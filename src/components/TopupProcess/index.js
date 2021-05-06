// @flow
import * as React from 'react';
import {Animated, Easing, View, I18nManager} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {Util} from '../../util';
import {AppStyles} from '../../App.style';
import {SliderModal} from '../SliderModal';
import {TopupProcess_ConfirmStep} from './confirmStep';
import {TopupProcess_SelectCard} from './selectCard';
import {Pages_AddCreditCard} from '../Pages.AddCreditCard';
import type {CreditCardDetailsType} from '../../util/types';
import {Loader} from '../Loader';
import API from '../../api';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {SetToast} from '../../redux/redux.actions/setToast';
import MicroSite from '../MicrositeWebView';
import {useTranslation} from 'react-i18next';
import CustomToast from '../customToast';
import {getFirstInstallTime} from 'react-native-device-info';

type Props = {
    close: ()=>void,
    amt: string,
    formattedAmt: string,
    onSuccess: (amt: string)=>void,
    onConfirm: (cardDetails: CreditCardDetailsType)=>Promise,
};


export const TopupProcess = (props: Props) => {
    const {t} = useTranslation();
    const modalRef = React.useRef();
    const {width, height} = Util.Functions.GetDeviceDimensions();
    const dispatch = useDispatch();
    const reduxState: ReducerTypes = useSelector(state => state);
    const [validateData, setValidateData] = React.useState<{ fee: number, vat: number, total: number }>(null);
    const [microSiteURL, setMicroSiteURL] = React.useState(null);
    const initiateResponseRef = React.useRef();
    const [submitting, setSubmitting] = React.useState(false);
    const [selectedHeightIndex, setSelectedHeightIndex] = React.useState(1);
    const [selectedCard, setSelectedCard] = React.useState(null);
    const slideAnimation = React.useRef(new Animated.Value(1)).current;
    const [savedCards, setSavedCards] = React.useState([]);
    React.useEffect(() => {
        console.log('here is useEffect');
        getSavedList();
    }, []);

    const validateTxn = async (cardType: CreditCardDetailsType) => {
        try {
            const amount = parseFloat(props.amt.replace(/,/g, ''));
            const response = await API.API_Calls.Payments.validateCardTopUp({
                amt: amount,
                cardNetwork: cardType,
                currency: Util.Constants.CURRENCY,
                walletNum: reduxState.UserDetails.wallets[0].id,
            });
            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
            } else {

                const fees = parseFloat(response.body[0].feeAmt.value);

                const vat = parseFloat(response.body[0].vatAmt.value);

                Util.Functions.LayoutAnimation('easeInEaseOut');

                const total = fees + vat + amount;
                console.log('here is the total', total);
                setValidateData(prev => ({fee: fees, vat: vat, total: total}));
            }
        } catch (e) {
            dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
        }
    };

    const onClose = React.useCallback(() => {
        modalRef.current.onClose();
    }, []);

    const updateSelectedPage = (page) => {
        if (page === 3) {
            setSelectedHeightIndex(2);
        } else {
            setSelectedHeightIndex(1);
        }
        Animated.spring(slideAnimation, {
            toValue: page,
            useNativeDriver: true,
        }).start();
    };

    const createSavedCard = async (values) => {
        try {
            console.log('all values', values);
            const cardNumber = await Util.Functions.RSAEncryption(values.cardNumber);
            const date = values.expiry.split('/');

            const response = await API.API_Calls.Payments.createSavedCard({
                type: 'Credit',
                isPrimary: values.isPrimary,
                cardAlias: values.cardAlias,
                cardNumber: cardNumber,
                expiryMonth: date[0],
                expiryYear: '20' + date[1],
            });
            if (response.withError === true) {
                return dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
            }
            return dispatch(SetToast('card has been saved seccssfully', 'success'));
        } catch (e) {
            return dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
        }
    };
    const onSelectSavedCard = React.useCallback((values: CreditCardDetailsType) => {
        setValidateData(null);
        console.log('here is the nuumber', values.savedCardInfo.maskedCardNumber.replace('*', 1));
        setSelectedCard(prev => ({...prev, ...values}));
        validateTxn(getTxnType(values.savedCardInfo.maskedCardNumber.replace('*', 1)));

        updateSelectedPage(1);

    }, []);

    const addNewCard = React.useCallback((values) => {

        console.log('here is all the values required');
        console.log('here is all the values required', values);
        setSelectedCard(values);
        if (values.saveCard) {
            createSavedCard(values);
        } else {
            setSelectedCard(values);
        }
        validateTxn(getTxnType(values.cardNumber));
        updateSelectedPage(1);
    }, []);

    const stopLoader = () => {
        setTimeout(() => {
            setSubmitting(false);
        }, 200);
    };

    const closeMicroSite = (isForcedClose: boolean, withError: boolean, paymentId) => {
        if (isForcedClose) {
            dispatch(SetToast(t('topUp.messages.2'), 'warning'));
            setMicroSiteURL(null);
            setSubmitting(false);
            return;
        }
        setMicroSiteURL(null);
        confirmPayment();
    };


    const getTxnType = (cardNumber: string) => {
        const type = Util.Functions.GetCreditCardType(cardNumber);
        switch (type) {
            case Util.Constants.CREDIT_CARD_TYPES.MADA:
                return (Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_MADA);
            case Util.Constants.CREDIT_CARD_TYPES.VISA:
                return (Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_VISA);
            case Util.Constants.CREDIT_CARD_TYPES.MASTER:
                return (Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_MASTER);
            default:
                return (Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_VISA);
        }
    };

    /**
     * initiate the payment, in case of 2D will call props.onSuccess in case of 3D security will open the microsite
     * @param cardDetails
     * @returns {Promise<unknown>}
     */
    const submitPayment = async (cardDetails: CreditCardDetailsType) => {
        const walletNumber = reduxState.UserDetails.wallets[0].id;
        const amount = parseFloat(props.amt.replace(/,/g, ''));
        let rowCcv = cardDetails.isSavedCard ? cardDetails.savedCardInfo.cvv2 : cardDetails.cvv;
        console.log('this is row', rowCcv);
        setSubmitting(true);
        try {

            const txnRequestType = Util.Functions.GetCreditCardType(cardDetails.cardNumber);
            let requestType;
            let request = {};
            if (cardDetails.isSavedCard) {
                const cvv = await Util.Functions.RSAEncryption(rowCcv);
                requestType = getTxnType(cardDetails.savedCardInfo.maskedCardNumber.replace('*', '1'));
                request = {
                    amt: amount,
                    walletNum: walletNumber,
                    consumerId: reduxState.UserDetails.consumerId,
                    txnRequestType: requestType,
                    currency: Util.Constants.CURRENCIES_LIST.SAR,
                    savedCardInfo: {
                        cardId: cardDetails.savedCardInfo.cardId,
                        cvv2: cvv,
                    },
                    saveCardFlag: 'Y',
                    isSavedCard: true,
                };
            } else {
                const [cardNum, name, cvv] = await Promise.all([
                    Util.Functions.RSAEncryption(cardDetails.cardNumber),
                    Util.Functions.RSAEncryption(cardDetails.cardHolderName),
                    Util.Functions.RSAEncryption(rowCcv),
                ]);
                requestType = getTxnType(cardDetails.cardNumber);
                request = {
                    txnRequestType: requestType,
                    amt: amount,
                    cardHolderName: name,
                    cardNum: cardNum,
                    consumerId: reduxState.UserDetails.consumerId,
                    walletNum: walletNumber,
                    currency: Util.Constants.CURRENCIES_LIST.SAR,
                    cvv2: cvv,
                    displayNumber: cardDetails.cardNumber.substring(0, 4),
                    type: Util.Constants.TOPUP_TYPES.CREDIT,
                    walletNum: walletNumber,
                    expiryDate: cardDetails.expiry,
                    cardNetwork: Util.Functions.GetCreditCardType(cardDetails.cardNumber),
                };
            }
            var initiateResponse = await API.API_Calls.Payments.initiateCardTopUp(request);

            if (initiateResponse.withError === true) {
                dispatch(SetToast(API.getErrorMessage(initiateResponse.errorCode), 'danger'));
                stopLoader();
                return Promise.reject();
            } else {
                if (initiateResponse.body.require3DSecurity === false && (initiateResponse.body.status === Util.Constants.PAYMENT_STATUSES.SUCCESS || initiateResponse.body.status === '3DS_REDIRECT')) {
                    stopLoader();
                    props.onSuccess(validateData.total);
                } else if (initiateResponse.body.require3DSecurity === false && (initiateResponse.body.status == !Util.Constants.PAYMENT_STATUSES.SUCCESS || initiateResponse.body.status == !'3DS_REDIRECT')) {
                    dispatch(SetToast(API.getErrorMessage(initiateResponse.errorCode), 'danger'));
                } else if (initiateResponse.body.require3DSecurity === true) {
                    setSubmitting(false);
                    //return reject just to return the slider to original place
                    let microSiteURL = initiateResponse.body.callBack3DSecurityURL;
                    microSiteURL = microSiteURL.replace(/amp;/g, '');
                    setMicroSiteURL(microSiteURL);
                    //set the response in ref to be able to access it in confirm payment
                    initiateResponseRef.current = initiateResponse;
                    console.log('initiateResponseRef.current.body.amt ', initiateResponseRef.current.body.amt);
                    return Promise.reject();
                }
            }
        } catch (e) {
            dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
            stopLoader();
            return Promise.reject();
        }

    };

    const remove = async (cardId) => {
        try {
            const response = await API.API_Calls.Payments.deleteSavedCard({
                consumerId: reduxState.UserDetails.consumerId,
                savedCardId: cardId,

            });
            if (response.withError === true) {

                return dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
            }
            return dispatch(SetToast('the chad has been deleted', 'success'));
            await getSavedList();
        } catch (e) {
            return dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));

        }
    };

    /**
     * this function will be used in case of 3D security, after coming back from micro site
     * @returns {Promise<void>}
     */
    const confirmPayment = async () => {
        const amount = parseFloat(props.amt.replace(/,/g, ''));
        const walletNumber = reduxState.UserDetails.wallets[0].id;
        setSubmitting(true);
        //todo we have to check with BE what other statuses we have to handle and what related messages
        try {
            const confirmResponse = await API.API_Calls.Payments.confirmCardTopUp({
                txnRefNum: initiateResponseRef.current.body.txnRefNum,
                paymentRefNum: initiateResponseRef.current.body.paymentRefNum,
                amt: initiateResponseRef.current.body.amt,
                currency: 'SAR',
                walletNum: walletNumber,
            });
            if (confirmResponse.withError === true || confirmResponse.body.status !== 'SUCCESS') {
                dispatch(SetToast(API.getErrorMessage(confirmResponse.errorCode), 'danger'));
                stopLoader();
                return;
            } else {
                //redirect to the success page
                stopLoader();

                props.onSuccess(amount);
            }
        } catch (e) {
            dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
            stopLoader();
        }
    };

    const getSavedList = async () => {

        try {

            const response = await API.API_Calls.Payments.getConsumerSavedCard({
                consumerPartyId: reduxState.UserDetails.consumerId,
            });
            if (response.withError === true) {
                return dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
            }
            setSavedCards(response.body);
            if (response.body.length === 0) {
                updateSelectedPage(3);
            } else {
                const defaultCard = response.body.filter(element => element.isPrimary === true);

                if (defaultCard.length === 0) {
                    updateSelectedPage(2);
                } else {

                    onSelectSavedCard({
                        savedCardInfo: {
                            maskedCardNumber: defaultCard[0].maskedCardNumber,
                            cardAlias: defaultCard[0].cardAlias,
                            cardId: defaultCard[0].savedCardId,
                            cvv2: '',
                        },
                        saveCardFlag: 'Y',
                        isSavedCard: true,
                    });
                }
            }
        } catch (e) {
            return dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));

        }
    };

    const onChangeSavedCardCcv = (value) => {
        let newsaved = {...selectedCard};
        newsaved.savedCardInfo.cvv2 = value;
        setSelectedCard(newsaved);

    };


    return (
        <SliderModal ref={modalRef} onClose={props.close} bgColor={AppStyles.base_color_10}
                     isModal={false}
                     heightSizes={[600, height]} selectedHeightIndex={selectedHeightIndex}>
            {/*this will animate let and right. The SliderModal will handle the animation top and downs */}
            <Animated.View
                style={{
                    flex: 1,
                    width: width * 3,
                    flexDirection: 'row',
                    opacity: slideAnimation.interpolate({
                        inputRange: [1, 1.5, 2, 2.5, 3],
                        outputRange: [1, 0.2, 1, 0.2, 1],
                    }),
                    transform: [{
                        translateX: slideAnimation.interpolate({
                            inputRange: [1, 2, 3],
                            outputRange: [0, I18nManager.isRTL ? width : -width, I18nManager.isRTL ? width * 2 : -width * 2],
                        }),
                    }],
                }}>
                <View style={{width: width}}>
                    <TopupProcess_ConfirmStep onClose={onClose} addNewCardAction={updateSelectedPage.bind(this, 2)}
                                              setSelectedCard={onChangeSavedCardCcv}

                                              amt={props.amt} onConfirm={submitPayment.bind(this, selectedCard)}
                                              changeCard={updateSelectedPage.bind(this, 2)} fees={validateData}
                                              isConfirmDisabled={selectedCard === null || validateData === null}
                                              selectedCardDetails={selectedCard}/>
                </View>
                <View style={{width: width}}>
                    <TopupProcess_SelectCard
                        removeCard={remove}
                        onSelectSavedCard={onSelectSavedCard}
                        savedCards={savedCards}
                        goBack={updateSelectedPage.bind(this, 1)}
                        addCard={updateSelectedPage.bind(this, 3)}/>
                </View>
                <View style={{width: width}}>
                    <Pages_AddCreditCard close={updateSelectedPage.bind(this, 1)} onSubmit={addNewCard}/>
                </View>
            </Animated.View>
            {
                submitting && <Loader visible={true}/>
            }
            {
                microSiteURL !== null &&
                <MicroSite url={microSiteURL} titleText={`Top Up ${Util.Functions.MoneyFormat(validateData.total)}`}
                           close={closeMicroSite}/>
            }
        </SliderModal>
    );
};

TopupProcess.defaultProps = {};
