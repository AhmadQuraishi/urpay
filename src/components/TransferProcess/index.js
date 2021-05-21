// @flow
import * as React from 'react';
import {useDispatch, useSelector} from 'react-redux';
import _ from 'lodash';
import {RootReducer} from '../../../App';
import API from '../../api';
import {Loader} from '../Loader';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {Util} from '../../util';
import {TransferProcess_Confirmation} from './confirmation';
import {SetToast} from '../../redux/redux.actions/setToast';
import {TransferProcess_Passcode} from './passcode';
import {TransferProcess_SuccessPage} from './successPage';
import AsyncStorage from '@react-native-community/async-storage';
import {TransferProcess_EnterAmt} from './enterAmt';
import {useTranslation} from 'react-i18next';
import {LOGIN_STATUS} from '../../redux/redux.actions/setLoginStatus';
import {enter} from 'react-native/Libraries/Utilities/ReactNativeTestTools';
import {SetIsTabsShowing} from '../../redux/redux.actions/setIsMenuShow';
import type {EnterAmountExtraFieldsType} from '../Pages.EnterAmount';
import type {GetBeneficiaryDetailsResType} from '../../api/beneficiaries.types';
import type {ExecuteMoneygramReqType} from '../../api/moneygram.types';
import type {CardTransferSubmittedValue} from '../../container/cards.walletToWallet';

export type TransferProcessType =
    'toWallet'
    | 'toMobile'
    | 'toMerchant'
    | 'toBeneficiary'
    | 'internationalBenef'
    | 'requestMoney'
    | 'splitBill'
    | 'issueNewCard'
    | 'bulkRequest'
    | 'betweenCards'

export type CardDetailsStateType = {
    id: string,//this will contain the account number
    cardProduct: string,
    cardType: string,
    applicationAddress: { city: string, addressRole: string } | {},
    embossingName: string,
    userId: string,
    walletNumber: string,
}


type TransferProcessSendToType =
    string
    |
    CardTransferSubmittedValue
    |
    CardDetailsStateType
    |
    GetBeneficiaryDetailsResType
    |
    //IBAN - Beneficiary
    { id: string, iban: string, fullName: string, relationShip: string, bankCode: string, bankName: string, type: string }
    |
    //wallet to wallet, split bill, request money
    { merchantName?: string, txnAmt: { value: number, currency: string }, billRef?: string, note: string, purpose: string, contactsList: { mobile: string, amt: number, currency: string }[] };

export type TransferProcessPropsType = {
    transferType: TransferProcessType,
    /*
    terminalId in case of merchant
    consumer wallet id in case of wallet
    mobile number in case of toMobile
     */
    sendTo: TransferProcessSendToType,
    amount: number | null,
    close: (isFinished: boolean)=>void,//used to know if the process is finished successfully
    qrType: 'dynamic' | 'static',
};

type TxnDetailsType = { txnAmt: number, txnCurrency?: string, discount?: string, sendAmt?: string, vatAmt: number, feeAmt: number, total: number, foreignCurrency: string, estimatedAmount?: boolean, moneyGramBodyDetails: ValidateMoneyGramTransferResType, contactsList?: { mobile: string, amt: number, currency: string }[] }
export type TransferProcessContextTypes = {
    amt: ?number,
    setLoader: (status: boolean)=>void,
    txnDetails: TxnDetailsType,
    sendToDetails: { value1: string, value2: string, value3: string, value4: string },
    sendFromDetails: { value1: string, value2: string },
    notURPayCustomer: boolean,
    moneyGramDetails: GetBeneficiaryDetailsResType
}

export const TransferProcessContext = React.createContext(null);
export const TransferProcess = (props: TransferProcessPropsType): any => {
    const dispatch = useDispatch();
    const {t, i18n} = useTranslation();
    const reduxState: ReducerTypes = useSelector(state => state);

    //set txn details after the validate. this state will be shared on all components.(context)
    const [txnDetails, setTxnDetails] = React.useState<TxnDetailsType>(null);

    //used to show confirmation page after the amount entered.
    const [enteredAmount, setEnteredAmount] = React.useState(props.amount);

    //used to show enter amount component
    const [showEnterAmount, setShowEnterAmount] = React.useState(false);

    //show loader while we calling txn API. it will block the screen
    const [submitting, setSubmitting] = React.useState(false);

    //used to show the passcode in case it require the user to enter the passcode.
    //ex: doing txn before login
    const [showPasscode, setShowPasscode] = React.useState(false);

    //Used to show success message after success transaction
    const [showSuccess, setShowSuccess] = React.useState(false);

    //will be set if consumer profile not found to show a message that we are going to send a message to the user
    const [userNotFound, setUserNotFound] = React.useState(false);

    //This will be used in case of scanning consumer QR
    const [sendToDetails, setSendToDetails] = React.useState<{ value1: string, value2: string, value3?: string, value4?: string }>(null);

    const [sendFromDetails, setSendFromDetails] = React.useState<{ value1: string, value2: string }>(null);

    //this will have all extra fields in enter amount page. ex: purpose of transfer
    const enterAmtScreenDetails = React.useRef<EnterAmountExtraFieldsType>(null);

    //this ref is passed to confirmation modal so we can close modal from here
    const confirmModalRef = React.useRef();

    //used to store transaction id
    const resultTxnId = React.useRef<string>(null);


    React.useEffect(() => {
        initialCheck();
    }, []);


    const initialCheck = async () => {
        if (props.amount !== null) {
            //amount sent from the parent - ex: Dynamic QR code
            setEnteredAmount(props.amount);
            if (props.transferType === 'toMerchant') {
                await getMerchantDisplayView();
            } else if (props.transferType === 'splitBill') {
                //do nothing
                setSendToDetails({
                    value1: props.sendTo.merchantName,
                    value2: `${Util.Functions.MoneyFormat(props.sendTo.txnAmt.value)} ${props.sendTo.txnAmt.currency}`,
                });
            } else if (props.transferType === 'bulkRequest') {
                //do nothing
                setSendToDetails({
                    value1: 'This request is not for a specific transaction',
                    value2: ``,
                });
            } else if (props.transferType === 'betweenCards') {
                if (props.sendTo.to.isWallet) {
                    setSendToDetails({
                        value1: `Account`,
                        value2: `${Util.Functions.MoneyFormat(reduxState.UserDetails.availableBalance)} SAR`,
                    });
                } else {
                    setSendToDetails({
                        value1: `Card ${props.sendTo.maskedVpan}`,
                        value2: `${Util.Functions.MoneyFormat(props.sendTo.to.balance)} ${props.sendTo.to.currency}`,
                    });
                }
                if (props.sendTo.from.isWallet === false) {
                    setSendFromDetails({
                        value1: `Card ${props.sendTo.maskedVpan}`,
                        value2: `${Util.Functions.MoneyFormat(props.sendTo.from.balance)} ${props.sendTo.from.currency}`,
                    });
                }
            } else if (props.transferType === 'issueNewCard') {
                //do nothing
                setSendToDetails({
                    value1: 'New Card Issuance',
                    value2: _.find(Util.Constants.CARDS_PRODUCTS_LIST, {id: props.sendTo.cardProduct}).title,
                    //  value3: props.sendTo.embossingName,
                    value4: props.sendTo.applicationAddress.city || '---',
                });
            } else {
                await getConsumerDisplayView();
            }
            validateTxn(props.amount);
        } else {
            setShowEnterAmount(true);
            if (props.transferType === 'toMerchant') {
                await getMerchantDisplayView();
            } else if (['internationalBenef', 'toBeneficiary'].indexOf(props.transferType) > -1) {
                if (props.sendTo.type === API.CONSTANTS.BENEFICIARIES_TYPE.LOCAL) {
                    setSendToDetails({
                        value1: props.sendTo.fullName,
                        value2: 'Bank Account',
                        value3: props.sendTo.bankName,
                        value4: props.sendTo.iban,
                    });
                } else {
                    //full name (first + last)
                    //delivery method.
                    //to be shown
                    setSendToDetails({
                        value1: `${props.sendTo.firstName} ${props.sendTo.lastName}`,
                        value2: t(`beneficiaries.${props.sendTo.deliveryOption}`),
                        value3: props.sendTo.deliveryOption === 'BANK_DEPOSIT' ? 'Account Number' : undefined,
                        value4: props.sendTo.iban,
                    });
                }
            } else {
                await getConsumerDisplayView();
            }
        }

        setTimeout(() => {
            dispatch(SetIsTabsShowing(false));
        }, 1000);
        return (() => {
            dispatch(SetIsTabsShowing(true));
        });
    };


    const setLoaderStatus = React.useCallback((status: boolean) => {
        setSubmitting(status);
    }, []);

    const onMoneyEntered = (enteredValue, formattedAmt, extraDetails) => {
        if (Util.Functions.MoneyFormatRemove(formattedAmt) > reduxState.UserDetails.availableBalance) {
            return (dispatch(SetToast('you entered more money then the available ', 'danger')));
        }
        if (props.amount > reduxState.UserDetails.availableBalance) {
            return (dispatch(SetToast('you entered more mony then the available ', 'danger')));
        }

        return new Promise((resolve) => {
            resolve();
            console.log('here we are');
            enterAmtScreenDetails.current = extraDetails;
            const amount = Util.Functions.MoneyFormatRemove(formattedAmt);
            setEnteredAmount(amount);
            validateTxn(amount);
            resolve();
        });
    };


    const closePasscode = React.useCallback((closeUsingRef: boolean) => {
        setShowPasscode(false);
    }, []);

    const closeConfirmModal = React.useCallback(() => {
        /*check if we got the amount from QR(dynamic QR) if yes, and the user trying to close the confirmation modal
        we have to call parent close to enable the qr code reading again.
        if we got amountDetails === null that means we have to open the enter amount module and then the confirmation module.
        so if the user close the confirmation module we are still in enter amount page so we don't need to enable the qr code reading again.
        */
        if (showEnterAmount === false) {
            props.close();
        } else {
            setEnteredAmount(null);
        }
    }, [enteredAmount]);


    /**
     * Get consumer details (img & name)
     * @param walletNum
     * @returns {Promise<void>}
     */
    const getConsumerDisplayView = async () => {
        try {
            let response;
            if (props.transferType === 'toWallet') {
                response = await API.API_Calls.ConsumerMng.getConsumerProfileDisplayDetails({walletNum: props.sendTo});
            } else {
                response = await API.API_Calls.ConsumerMng.getConsumerProfileDisplayDetails({mobile: props.sendTo});
            }
            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                setUserNotFound(true);
                setSendToDetails({
                    value1: props.sendTo,
                    value2: '---',
                });
                return;
            } else {
                setSendToDetails({
                    value1: i18n.language === 'ar' ? response.body.name?.ar : response.body.name?.en,
                    value2: props.sendTo,
                });
            }
        } catch (e) {
            if (['E430037', 'E430038'].indexOf(e.errorCode) > -1) {
                setSendToDetails({
                    value1: props.sendTo,
                    value2: '---',
                });
                setUserNotFound(true);
            } else if (['E200986'].indexOf(e.errorCode) > -1) {
                //handle scan qr code from outside, user not logged in
                setSendToDetails({
                    value1: props.sendTo,
                    value2: '---',
                });
            } else {
                dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
            }
        }
    };

    /**
     * Used to get merchant details. merchant name & branch name
     * @param merchantId
     * @returns {Promise<void>}
     */
    const getMerchantDisplayView = async () => {
        try {
            const response = await API.API_Calls.WalletManage.getTerminalDisplay({terminalId: props.sendTo});
            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
            } else {
                if (i18n.language === 'ar') {
                    setSendToDetails({value1: response.body.merchantName.ar, value2: response.body.terminalName.ar});
                } else {
                    setSendToDetails({value1: response.body.merchantName.en, value2: response.body.terminalName.en});
                }

            }
        } catch (e) {
            dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        }
    };

    /**
     * validate transaction and get the fees
     * @param amount
     * @returns {Promise<void>}
     */
    const validateTxn = async (amount: number | string) => {
        const consumerId = await AsyncStorage.getItem(Util.Constants.ASYNC_STORAGE_KEYS.CONSUMER_ID);

        Util.Functions.LayoutAnimation();
        if (props.transferType === 'toMerchant') {
            try {
                const response = await API.API_Calls.Transfers.walletToMerchantValidation({
                    amt: parseFloat(amount),
                    consumerId: consumerId,
                    currency: 'SAR',
                    paymentType: Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MERCHANT_QR,
                    targetTerminalId: props.sendTo,
                    qrType: props.qrType === 'static' ? API.CONSTANTS.WALLET_TO_MERCHANT_VALIDATE_QR_TYPE.STATIC : API.CONSTANTS.WALLET_TO_MERCHANT_VALIDATE_QR_TYPE.DYNAMIC,
                });

                if (response.withError === true) {
                    dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                    return;
                }
                const txnAmt = amount;
                const txnVat = response.body[0].vatAmt.value;
                const feeCategory = response.body[0].category;
                const feePercentage = response.body[0].percentage;
                const txnFee = response.body[0].feeAmt.value;
                //get total and correct fee amount
                const calculation = Util.Functions.CalculateFees({
                    category: feeCategory,
                    percentage: feePercentage,
                    txnAmt: txnAmt,
                    vatAmt: txnVat,
                    feeAmt: txnFee,
                });

                setTxnDetails({
                    txnAmt: txnAmt,
                    vatAmt: txnVat,
                    feeAmt: calculation.fee,
                    total: calculation.total,
                });
            } catch (e) {
                confirmModalRef.current.onClose();
                dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
            }
        } else if (props.transferType === 'toWallet') {
            try {
                const response = await API.API_Calls.Transfers.walletToWalletValidation({
                    amt: parseFloat(amount),
                    consumerId: consumerId,
                    currency: 'SAR',
                    paymentType: Util.Constants.TRANSACTION_REQUEST_TYPES.PAY,
                    sourceWalletNum: reduxState.UserDetails.wallets[0].id,
                    targetWalletNum: props.sendTo,
                });

                if (response.withError === true) {
                    dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                    return;
                }
                const txnAmt = amount;
                const txnVat = response.body[0].vatAmt.value;
                const feeCategory = response.body[0].category;
                const feePercentage = response.body[0].percentage;
                const txnFee = response.body[0].feeAmt.value;
                //get total and correct fee amount
                const calculation = Util.Functions.CalculateFees({
                    category: feeCategory,
                    percentage: feePercentage,
                    txnAmt: txnAmt,
                    vatAmt: txnVat,
                    feeAmt: txnFee,
                });

                setTxnDetails({
                    txnAmt: txnAmt,
                    vatAmt: txnVat,
                    feeAmt: calculation.fee,
                    total: calculation.total,
                });
            } catch (e) {
                confirmModalRef.current.onClose();
                dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
            }
        } else if (props.transferType === 'requestMoney') {
            try {
                const response = await API.API_Calls.MoneyRequest.moneyRequestValidate({
                    amount: parseFloat(amount),
                    receiverMobileNumber: props.sendTo,
                    requesterMobileNumber: reduxState.UserDetails.mobile,
                    requesterWalletNumber: reduxState.UserDetails.wallets[0].id,
                });

                if (response.withError === true) {
                    dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                    return;
                }

                const txnAmt = amount;
                const txnVat = response.body.fees[0].vatAmount.value;
                const feeCategory = response.body.fees[0].category;
                const feePercentage = response.body.fees[0].percentage;
                const txnFee = response.body.fees[0].feeAmount.value;
                //get total and correct fee amount
                const calculation = Util.Functions.CalculateFees({
                    category: feeCategory,
                    percentage: feePercentage,
                    txnAmt: txnAmt,
                    vatAmt: txnVat,
                    feeAmt: txnFee,
                });

                setTxnDetails({
                    txnAmt: txnAmt,
                    vatAmt: txnVat,
                    feeAmt: calculation.fee,
                    total: calculation.total,
                });
            } catch (e) {
                confirmModalRef.current.onClose();
                dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
            }
        } else if (props.transferType === 'toBeneficiary') {
            try {
                const response = await API.API_Calls.Transfers.walletToBankValidation({
                    amount: parseFloat(amount),
                    currency: 'SAR',
                    sourceWalletNumber: reduxState.UserDetails.wallets[0].id,
                    targetAdhocBeneficiaryFullName: props.sendTo.fullName,
                    targetAdhocBeneficiaryIBAN: props.sendTo.iban,
                    transactionRequestType: Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_SARIE,
                });

                if (response.withError === true) {
                    dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                    return;
                }

                const txnAmt = amount;
                const txnVat = response.body[0].vatAmt.value;
                const feeCategory = response.body[0].feeCategory;
                const feePercentage = response.body[0].percentage;
                const txnFee = response.body[0].feeAmt.value;
                //get total and correct fee amount
                const calculation = Util.Functions.CalculateFees({
                    category: feeCategory,
                    percentage: feePercentage,
                    txnAmt: txnAmt,
                    vatAmt: txnVat,
                    feeAmt: txnFee,
                });

                setTxnDetails({
                    txnAmt: txnAmt,
                    vatAmt: txnVat,
                    feeAmt: calculation.fee,
                    total: calculation.total,
                });
            } catch (e) {
                confirmModalRef.current.onClose();
                dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
            }
        } else if (props.transferType === 'internationalBenef') {
            try {
                const response = await API.API_Calls.MoneyGram.validateMoneyGramTransfer({
                    beneficiaryId: props.sendTo.id,
                    sourceWalletNumber: reduxState.UserDetails.wallets[0].id,
                    sourceConsumerId: reduxState.UserDetails.consumerId,
                    deliveryOption: props.sendTo.deliveryOption,
                    sendAmount: parseFloat(amount),
                    sendCurrency: 'SAR',
                    promoCode: enterAmtScreenDetails.current.promoCode,
                    senderIntendedUseOfMGIServices: enterAmtScreenDetails.current.senderIntendedUse,
                    transactionRequestType: Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM,
                    receiveCountry: props.sendTo.countryCode,
                    receiveCurrency: props.sendTo.currency,
                    receiverFirstName: props.sendTo.firstName,
                    receiverLastName: props.sendTo.lastName,
                    receiverPhoneCountryCode: '966',
                    purposeOfTransaction: enterAmtScreenDetails.current.purposeOfTransfer,
                    accountNumber: props.sendTo.iban,
                    receiveAgentID: props.sendTo.agentId,
                    receiverDynamicFields: {keyValuePair: props.sendTo.dynamicFields},
                });


                if (response?.withError === true) {
                    dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                    return;
                }
                API.setHeaderData({moneygramSignature: response.body.token});
                setTxnDetails({
                    txnAmt: response.body.feeInfo.validReceiveAmount ? response.body.feeInfo.validReceiveAmount : response.body.feeInfo.receiveAmounts.totalReceiveAmount,
                    txnCurrency: response.body.feeInfo.validReceiveCurrency ? response.body.feeInfo.validReceiveCurrency : response.body.feeInfo.receiveAmounts.payoutCurrency,
                    vatAmt: response.body.feeInfo.totalVatAmount,
                    feeAmt: response.body.feeInfo.sendAmounts.totalSendFees,
                    total: response.body.feeInfo.sendAmounts.totalAmountToCollect,
                    discount: response.body.feeInfo.sendAmounts.totalDiscountAmount,
                    sendAmt: response.body.feeInfo.sendAmounts.sendAmount,
                    moneyGramBodyDetails: response.body.executeBody,
                    estimatedAmount: response.body.feeInfo.estimatedReceiveAmount !== undefined,
                });
            } catch (e) {
                confirmModalRef.current.onClose();
                dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
            }

        } else if (props.transferType === 'splitBill') {
            //todo check with BE - do nothing for now
            setTxnDetails({
                txnAmt: props.amount,
                vatAmt: 0,
                feeAmt: 0,
                total: props.amount,
                contactsList: props.sendTo.contactsList,
            });
        } else if (props.transferType === 'bulkRequest') {
            //todo check with BE - do nothing for now
            setTxnDetails({
                txnAmt: props.amount,
                vatAmt: 0,
                feeAmt: 0,
                total: props.amount,
                contactsList: props.sendTo.contactsList,
            });
        } else if (props.transferType === 'issueNewCard') {
            try {
                const response = await API.API_Calls.Cards.cardIssuanceValidate({
                    cardProduct: props.sendTo.cardProduct,
                    cardType: 'VIRTUAL',
                    walletNumber: reduxState.UserDetails.wallets[0].id,
                    // embossingName: reduxState.UserDetails.consumerFirstName?.en,
                    txnRequestType: props.sendTo.cardProduct === '0001' ? 'PLATINUM_CARD_ISSUANCE' : 'CLASSIC_CARD_ISSUANCE',
                    consumerId: reduxState.UserDetails.consumerId,
                });
                console.log('------->>>', response);
                if (response.withError === true) {
                    dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                    return;
                }
                console.log('RESPONS: ', response.body);
                setTxnDetails({
                    txnAmt: null,
                    vatAmt: response.body.vatAmt ? response.body.vatAmt : 0,
                    feeAmt: response.body.feeAmt ? response.body.feeAmt : 0,
                    total: response.body.vatAmt + response.body.feeAmt,
                });
            } catch (e) {
                confirmModalRef.current.onClose();
                dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
            }

        } else if (props.transferType === 'betweenCards') {
            let response;
            if (props.sendTo.from.isWallet === true) {
                response = await API.API_Calls.Cards.validateCardLoad({
                    // targetCurrencyAlpha: props.sendTo.to.currency,
                    // targetCurrencyCode: props.sendTo.to.currencyCode,
                    // targetAmt: parseFloat(props.sendTo.amt),
                    // sourceWalletNum: reduxState.UserDetails.wallets[0].id,
                    // targetVpan: props.sendTo.vpan,
                    // userId: reduxState.UserDetails.consumerId,
                    targetCardVPAN: props.sendTo.vpan,
                    sourceWalletNumber: reduxState.UserDetails.wallets[0].id,
                    targetAmount: {
                        currency: props.sendTo.to.currency,
                        value: parseFloat(props.sendTo.amt),
                    },
                    accountNumber: props.sendTo.id,
                    transactionRequestType: 'CARD_LOADING',
                });
            } else if (props.sendTo.to.isWallet === true) {
                response = await API.API_Calls.Cards.validateCardUnLoad({
                    // walletNum: reduxState.UserDetails.wallets[0].id,
                    // refCode: Util.Functions.GenerateRandomKey(12).key,
                    // transactionCurrency: props.sendTo.to.currency,
                    // transactionAmount: props.sendTo.amt,
                    // vpan: props.sendTo.vpan,
                    // customerCode: reduxState.UserDetails.consumerId,
                    sourceCardVPAN: props.sendTo.vpan,
                    targetWallet: reduxState.UserDetails.wallets[0].id,
                    sourceAmount: {
                        currency: props.sendTo.from.currency,
                        value: parseFloat(props.sendTo.amt),
                    },
                    AccountNumber: props.sendTo.id,
                    transactionRequestType: 'CARD_UNLOADING',
                });
            } else {
                response = await API.API_Calls.Cards.cardExchangeCurrency({
                    type: 'validate',
                    description: 'Testing',
                    vpan: props.sendTo.vpan,
                    amount: props.sendTo.amt,
                    toCurrency: props.sendTo.to.currency,
                    fromCurrency: props.sendTo.from.currency,
                    accountNumber: props.sendTo.id,
                    consumerId: reduxState.UserDetails.consumerId,
                });
            }
            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                return;
            }
            if (props.sendTo.to.isWallet === true) {

            }
            console.log("response.body_____")
            console.log(response.body)
            setTxnDetails({
                toSendAmount:props.sendTo.amt,
                toSendCurrency:props.sendTo.type==='load'?props.sendTo.to.currency:props.sendTo.from.currency,
                txnAmt: response.body.sourceAmount ? response.body.sourceAmount.value : response.body.targetAmount.value,
                txnCurrency: response.body.sourceAmount ? response.body.sourceAmount.currency : response.body.targetAmount.currency,
                vatAmt: response.body.vatAmount.value,
                vatAmtc: response.body.vatAmount.currency,
                feeAmt: response.body.feeAmount.value,
                feeAmtc: response.body.feeAmount.currency,
                total: props.sendTo.type==='load'? (response.body.sourceAmount.value + response.body.feeAmount.value + response.body.vatAmount.value) : (parseFloat(props.sendTo.amt)+ response.body.feeAmount.value + response.body.vatAmount.value),
                sendAmt: props.sendTo.exchangeAmount,
            });
            console.log('__________________setTxnDetails_________________');
            console.log('__________________setTxnDetails_________________');
            console.log(response.body.vatAmount.value);
            console.log(response.body.feeAmount.value);

        } else {
            try {
                if (userNotFound === true) {
                    setTxnDetails({
                        txnAmt: amount,
                        vatAmt: 0,
                        feeAmt: 0,
                        total: amount,
                    });
                    return;
                }
                const response = await API.API_Calls.Transfers.walletToMobileValidation({
                    amt: parseFloat(amount),
                    currency: 'SAR',
                    paymentType: Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MOBILE,
                    sourceWalletNum: reduxState.UserDetails.wallets[0].id,
                    targetMobileNum: props.sendTo,
                });

                if (response.withError === true) {
                    dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                    return;
                }
                const txnAmt = amount;
                const txnVat = response.body[0].vatAmt.value;
                const feeCategory = response.body[0].category;
                const feePercentage = response.body[0].percentage;
                const txnFee = response.body[0].feeAmt.value;
                //get total and correct fee amount
                const calculation = Util.Functions.CalculateFees({
                    category: feeCategory,
                    percentage: feePercentage,
                    txnAmt: txnAmt,
                    vatAmt: txnVat,
                    feeAmt: txnFee,
                });

                setTxnDetails({
                    txnAmt: txnAmt,
                    vatAmt: txnVat,
                    feeAmt: calculation.fee,
                    total: calculation.total,
                });
            } catch (e) {
                confirmModalRef.current.onClose();
                dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
            }
        }
    };


    //used when the user slide the confirmation
    const onConfirm = async () => {
        onSubmit();
        return Promise.reject();
    };


    //submit transaction
    //this api will be called eigth from "confirm" function or directly if the user is not logged in
    const onSubmit = async (password: string) => {
        return new Promise(async (resolve, reject) => {
            setSubmitting(true);
            try {
                const reduxState: ReducerTypes = RootReducer.getState();
                let response;
                if (props.transferType === 'toMerchant') {
                    response = await API.API_Calls.Transfers.walletToMerchantExecution({
                        amt: parseFloat(enteredAmount),
                        currency: Util.Constants.CURRENCY,
                        paymentDescription: 'Testing',
                        paymentPurposeCode: enterAmtScreenDetails.current?.purposeOfTransfer || '001',
                        paymentType: Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MERCHANT_QR,
                        sourceWalletNum: reduxState.UserDetails.wallets[0].id,
                        targetTerminalId: props.sendTo,
                    });
                } else if (props.transferType === 'toWallet') {
                    response = await API.API_Calls.Transfers.walletToWalletExecution({
                        amt: parseFloat(enteredAmount),
                        currency: Util.Constants.CURRENCY,
                        paymentDescription: 'sss',
                        paymentPurposeCode: enterAmtScreenDetails.current?.purposeOfTransfer,
                        paymentType: Util.Constants.TRANSACTION_REQUEST_TYPES.PAY,
                        sourceWalletNum: reduxState.UserDetails.wallets[0].id,
                        targetWalletNum: props.sendTo,
                    });
                } else if (props.transferType === 'requestMoney') {
                    //request money from mobile number
                    response = await API.API_Calls.MoneyRequest.moneyRequestCreate({
                        amount: parseFloat(enteredAmount),
                        currency: 'SAR',
                        receiverMobileNumber: props.sendTo,
                        requesterMobileNumber: reduxState.UserDetails.mobile,
                        requesterWalletNumber: reduxState.UserDetails.wallets[0].id,
                        transactionRequestType: Util.Constants.TRANSACTION_REQUEST_TYPES.CONSUMER_MONEY_REQUEST,
                        transactionPurpose: '001',
                        transactionDescription: enterAmtScreenDetails.current.description,

                    });
                } else if (props.transferType === 'toBeneficiary') {
                    //request money from mobile number
                    response = await API.API_Calls.Transfers.walletToBankExecute({
                        amount: parseFloat(enteredAmount),
                        currency: 'SAR',
                        targetAdhocBeneficiaryIBAN: props.sendTo.iban,
                        targetAdhocBeneficiaryFullName: props.sendTo.fullName,
                        targetAdhocBeneficiaryBankCode: props.sendTo.bankCode,
                        sourceWalletNumber: reduxState.UserDetails.wallets[0].id,
                        transactionRequestType: Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_SARIE,
                        transactionPurpose: '001',
                        transactionDescription: '',
                    });
                } else if (props.transferType === 'internationalBenef') {
                    //request money from mobile number
                    response = await API.API_Calls.MoneyGram.executeMoneyGramTransfer(txnDetails.moneyGramBodyDetails);

                } else if (props.transferType === 'splitBill') {
                    //request money from mobile number
                    response = await API.API_Calls.MoneyRequest.moneyRequestBulkCreate({
                        transactionRequestType: Util.Constants.TRANSACTION_REQUEST_TYPES.CONSUMER_MONEY_REQUEST,
                        transactionPurpose: '001',
                        transactionDescription: props.sendTo.note,
                        requesterWalletNumber: reduxState.UserDetails.wallets[0].id,
                        requesterMobileNumber: reduxState.UserDetails.mobile,
                        parentTransactionReferenceId: props.sendTo.billRef,
                        subMoneyRequests: props.sendTo.contactsList.map(x => ({
                            amount: {value: parseFloat(x.amt), currency: x.currency},
                            receiverMobileNumber: x.mobile,
                        })),
                    });
                } else if (props.transferType === 'bulkRequest') {
                    //request money from mobile number
                    response = await API.API_Calls.MoneyRequest.moneyRequestBulkCreate({
                        transactionRequestType: Util.Constants.TRANSACTION_REQUEST_TYPES.CONSUMER_MONEY_REQUEST,
                        transactionPurpose: '001',
                        transactionDescription: props.sendTo.note,
                        requesterWalletNumber: reduxState.UserDetails.wallets[0].id,
                        requesterMobileNumber: reduxState.UserDetails.mobile,
                        parentTransactionReferenceId: props.sendTo.billRef,
                        subMoneyRequests: props.sendTo.contactsList.map(x => ({
                            amount: {value: parseFloat(x.amt), currency: x.currency},
                            receiverMobileNumber: x.mobile,
                        })),
                    });
                } else if (props.transferType === 'issueNewCard') {
                    response = await API.API_Calls.Cards.cardIssuance({
                        applicationAddress: props.sendTo.applicationAddress,
                        cardProduct: props.sendTo.cardProduct,
                        cardType: props.sendTo.cardType,
                        // embossingName: props.sendTo.embossingName,
                        userId: props.sendTo.userId,
                        walletNumber: props.sendTo.walletNumber,
                    });

                } else if (props.transferType === 'betweenCards') {
                    if (props.sendTo.from.isWallet === true) {
                        response = await API.API_Calls.Cards.executeCardLoad({
                            targetCardVPAN: props.sendTo.vpan,
                            sourceWalletNumber: reduxState.UserDetails.wallets[0].id,
                            targetAmount: {
                                currency: txnDetails.txnCurrency,
                                value: parseFloat(txnDetails.txnAmt),
                            },
                            accountNumber: props.sendTo.id,
                            transactionRequestType: 'CARD_LOADING',
                            // walletNum: reduxState.UserDetails.wallets[0].id,
                            // transactionCurrency: props.sendTo.to.currency,
                            // transactionAmount: parseFloat(props.sendTo.amt),
                            //customerCode: reduxState.UserDetails.consumerId,
                            // vpan: props.sendTo.vpan,
                            //description: 'testing',
                            // refCode: Util.Functions.GenerateRandomKey(12).key,
                        });
                    } else {
                        response = await API.API_Calls.Cards.executeCardUnLoad({
                            // txnRequestType: Util.Constants.TRANSACTION_REQUEST_TYPES.CARD_UNLOAD,
                            // targetCurrency: props.sendTo.to.currency,
                            // targetCurrencyCode: props.sendTo.to.currencyCode,
                            // targetAmount: parseFloat(props.sendTo.amt),
                            // sourceCurrency: props.sendTo.from.currency,
                            // sourceCurrencyCode: props.sendTo.from.currencyCode,
                            // sourceAmt: parseFloat(props.sendTo.amt),
                            // targetWallet: reduxState.UserDetails.wallets[0].id,
                            // sourceVpan: props.sendTo.vpan,
                            // userId: reduxState.UserDetails.consumerId,
                            sourceCardVPAN: props.sendTo.vpan,
                            targetWallet: reduxState.UserDetails.wallets[0].id,
                            sourceAmount: {
                                currency: props.sendTo.from.currency,
                                value: parseFloat(props.sendTo.amt),
                            },
                            targetAmount: {
                                currency: txnDetails.txnCurrency,
                                value: parseFloat(txnDetails.txnAmt),
                            },
                            accountNumber: props.sendTo.id,
                            transactionRequestType: 'CARD_UNLOAD',

                        });
                    }
                } else {
                    //to mobile
                    if (userNotFound === true) {
                        response = await API.API_Calls.Transfers.moneyGift({
                            amount: parseFloat(enteredAmount),
                            currency: 'SAR',
                            transactionRequestType: Util.Constants.TRANSACTION_REQUEST_TYPES.SEND_MONEY,
                            targetMobileNumber: props.sendTo,
                            sourceWalletNumber: reduxState.UserDetails.wallets[0].id,
                        });
                    } else {
                        response = await API.API_Calls.Transfers.walletToMobileExecution({
                            amt: parseFloat(enteredAmount),
                            currency: Util.Constants.CURRENCY,
                            paymentDescription: '',
                            paymentPurposeCode: enterAmtScreenDetails.current?.purposeOfTransfer,
                            paymentType: Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MOBILE,
                            sourceWalletNum: reduxState.UserDetails.wallets[0].id,
                            targetMobileNum: props.sendTo,
                        });
                    }
                }

                if (response.withError === true) {
                    dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                    setSubmitting(false);
                    return;
                } else {
                    //store transaction id before set success to true
                    if (props.transferType === 'internationalBenef') {
                        resultTxnId.current = response.body.referenceNumber;
                    } else {
                        resultTxnId.current = response.body.transactionId;
                    }
                    setSubmitting(false);
                    setShowSuccess(true);
                }
            } catch (e) {
                console.log(e);
                dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
                setSubmitting(false);
            }
        });
    };

    const appHeaderRender = React.useCallback(() => {
        switch (props.transferType) {
            case 'requestMoney':
                return 'general.newMoneyReq';
            default:
                return 'general.newTrans';
        }
    }, []);
    return (
        <TransferProcessContext.Provider
            value={{
                amt: enteredAmount,
                setLoader: setLoaderStatus,
                txnDetails: txnDetails,
                sendToDetails: sendToDetails,
                sendFromDetails: sendFromDetails,
                notURPayCustomer: userNotFound,
                moneyGramDetails: props.sendTo,
            }}>
            {
                //in case the user close this modal we are going to call parent close
                showEnterAmount === true &&
                <TransferProcess_EnterAmt headerTitle={t(appHeaderRender())} onMoneyEntered={onMoneyEntered}
                                          close={props.close} txnType={props.transferType}
                                          showIncludeFeesSwitch={false}/>
            }
            {
                enteredAmount !== null &&
                <TransferProcess_Confirmation  {...props} close={closeConfirmModal} forwardRef={confirmModalRef}
                                               onConfirm={onConfirm}/>
            }
            {
                showPasscode === true &&
                <TransferProcess_Passcode close={closePasscode} onSubmit={onSubmit}/>
            }
            {
                showSuccess === true &&
                <TransferProcess_SuccessPage txnId={resultTxnId.current} transferType={props.transferType}
                                             close={props.close.bind(this, true)}/>
            }
            {
                submitting === true && <Loader visible={true}/>
            }

        </TransferProcessContext.Provider>
    );

};
