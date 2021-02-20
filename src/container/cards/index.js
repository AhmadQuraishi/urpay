// @flow
import * as React from 'react';
import {Text, StyleSheet, View, ScrollView, Animated, TouchableOpacity, Dimensions} from 'react-native';
import {useTranslation} from 'react-i18next';
import {AppHeader} from '../../components/AppHeader';
import {Cards_CreditCard} from '../../components/Cards.CreditCard';
import {Card_Header} from '../../components/Card.Header';
import {Cards_Details} from '../cards.details';
import {AddCardButton} from '../../components/AddCardButton';
import style from './style';
import API from '../../api';
import {SetToast} from '../../redux/redux.actions/setToast';
import {Util} from '../../util';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useDispatch, useSelector} from 'react-redux';
import PageContainer from '../../components/PageContainer';
import {ActivityIndicator} from '../../components/ActivityIndicator';
import {AppStyles} from '../../App.style';
import {Cards_BalanceCards} from '../../components/Cards.BalanceCards';
import {SliderModal_Expandable} from '../../components/SliderModal.Expandable';
import {bindActionCreators} from 'redux';
import {SetLoginStatus} from '../../redux/redux.actions/setLoginStatus';
import {SetIsTabsShowing} from '../../redux/redux.actions/setIsMenuShow';
import {TapAndPay} from './tapAndPay';
import {LastTransactionList} from '../cards.transactionList/lastTransactionList';
import {Cards_Info} from '../cards.info';
import {PrivateRoutes} from '../../routes/RoutesList';

type Props = {};

export const CardDetailsContext = React.createContext(null);
export const Cards = (props: Props) => {
    const {t} = useTranslation();
    const {height, width} = Dimensions.get('window');
    const [disabled, setDisabled] = React.useState(false);
    const [animationListTransform, setAnimationListTransform] = React.useState([]);
    const [animationListOpacity, setAnimationListOpacity] = React.useState([]);
    const dispatch = useDispatch();
    const [data, setData] = React.useState(null);
    const reduxState: ReducerTypes = useSelector(state => state);
    const scrollRef = React.useRef();
    const [heightHead, setHeightHead] = React.useState(100);
    const [showCardDetails, setShowCardDetails] = React.useState(false);
    const [vPan, setvPan] = React.useState(null);
    const [cardDetails, setCardDetails] = React.useState(null);
    const [cardDetailsProp, setCardDetailsProp] = React.useState(null);
    const modalRef = React.useRef();
    const modalRef2 = React.useRef();
    const modalRef3 = React.useRef();
    const disableTxnModalSlider = React.useRef(false);

    React.useEffect(() => {
        callAPI(0);
    }, []);

    const callAPI = async (pageNumber = 0) => {
        try {
            const response = await API.API_Calls.Cards.getCardsListInquiry(
                {consumerId: reduxState.UserDetails.consumerId},
            );
            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
            } else {

                const newData = Util.Functions.SortSectionListOnTitle(pageNumber === 0 ? [] : data, response.body.cardDetailsList);
                setData(newData);
                startAnimation(newData.length);
            }
        } catch (e) {
            if (e?.errorCode === 'E430063') {
                if (data === null) {
                    setData([]);
                }
            } else {
                dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
            }
        }
    };

    const getCardDetails = async (cardVpan) => {
        try {
            const response = await API.API_Calls.Cards.getCardsDetails({
                cardId: cardVpan,
                customerCode: reduxState.UserDetails.consumerId,
            });
            if (response.withError === true) {
                console.log('ERROR WITH RESPONSE __________________');
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
            } else {
                console.log('ERROR WHEN CALLING __________________');
                setCardDetails(response);
                console.log(response.body);
                console.log('__________________');
                console.log(response.body.accountDetailsList[0].accountDetails);
                setCardDetailsProp({
                    earned: response.body.accountDetailsList[0].accountDetails.availableBalance,
                    renewedOn: response.body.cardDetailsList[0].cardDetails.expiryDate,
                });
            }
        } catch (e) {
            console.log('ERROR WHEN catch __________________');
            dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        }
    };


    const startAnimation = (lengthOfAnimation: number) => {
        const transformArray = [];
        const opacityArray = [];
        const transformArray2 = [];
        const opacityArray2 = [];
        const xSize = 0;
        let ySize = 175;
        for (let x = 0; x < lengthOfAnimation; x++) {
            transformArray.push(new Animated.ValueXY({x: 0, y: 0}));
            opacityArray.push(new Animated.Value(0));
        }
        for (let x = 0; x < lengthOfAnimation; x++) {
            transformArray2.push(
                Animated.spring(transformArray[x], {
                    toValue: {x: xSize, y: ySize},
                    // duration: 1500,
                    useNativeDriver: true,
                }));
            opacityArray2.push(
                Animated.spring(opacityArray[x], {
                    toValue: 1,
                    // duration: 1000,
                    useNativeDriver: true,
                }));
            ySize = ySize + 175;
        }
        setAnimationListTransform(transformArray);
        setAnimationListOpacity(opacityArray);
        Animated.parallel(transformArray2).start();
        Animated.parallel(opacityArray2).start();
    };

    const addMoney = () => {
    };

    const addNewCard = () => {
        props.navigation.push(PrivateRoutes.CARDS.ADD_NEW);
    };

    const goBack = () => {
        props.navigation.reset({index: 0, routes: [{name: 'Dashboard'}]});
    };
    const transactionsListStatus = (isEmpty: booelan) => {
        if (isEmpty === false) {
            disableTxnModalSlider.current = true;
        }
    };
    const moveCard = async (index, vPanCard) => {

        // bindActionCreators({ SetIsTabsShowing}, dispatch);
        //dispatch(SetIsTabsShowing(false))
        await getCardDetails(vPanCard);
        setHeightHead(200);
        //setShowDetails(true);
        const transformArray = [];
        const opacityArray = [];
        console.log(index);
        for (let x = 0; x < data.length; x++) {


            transformArray.push(Animated.spring(animationListTransform[index], {
                toValue: {x: 0, y: -50},
                // duration: 1500,
                useNativeDriver: true,
            }));
            if (x !== index) {
                opacityArray.push(Animated.spring(animationListOpacity[x], {
                    toValue: 0,
                    // duration: 1000,
                    useNativeDriver: true,
                }));
            }
            Animated.parallel(transformArray).start();
            Animated.parallel(opacityArray).start();

        }
        scrollRef.current?.scrollTo({
            y: 0,
            animated: true,
        });
        setDisabled(true);


    };
    const navigateToDetails = () => {
        setShowCardDetails(true);

    };

    return (
        <>

            {/*<PageContainer withPadding={false} style={style.pageContainer}>*/}<Card_Header
            leftIcon={{icon: 'Back', action: goBack, label: t('general.urPayCards')}}
            rightIcon={{action: goBack, label: t('general.benefits')}} height={heightHead}/><CardDetailsContext.Provider
            value={{cardDetails: cardDetails}}>

            {
                data === null ?
                    <ActivityIndicator/>
                    :
                    <View style={style.cardContainer}>
                        <ScrollView contentContainerStyle={{height: 250 * data.length}}
                                    showsVerticalScrollIndicator={false}
                                    ref={scrollRef}>
                            {/*<View style={style.cardContainer}>*/}
                            {
                                animationListTransform.map((card, index) => {
                                    const cardInfo = data[index];
                                    const vPanCard = cardInfo.cardDetails.responseCardIdentifier.vPan;
                                    return (
                                        <TouchableOpacity onPress={() => moveCard(index, vPanCard)} disabled={disabled}>
                                            <Animated.View style={{
                                                opacity: animationListOpacity[index],
                                                transform: card.getTranslateTransform(),

                                            }} key={index}>

                                                <Cards_CreditCard type={'VISA'}
                                                                  cardNum={cardInfo.cardDetails.responseCardIdentifier.pan}
                                                                  userName={cardInfo.cardDetails.fullName}
                                                                  style={style.cards} key={index}
                                                                  cardDetails={cardDetailsProp}
                                                                  onDetailsPress={navigateToDetails}
                                                />
                                                {/*{cardDetails}*/}
                                            </Animated.View>
                                            {/*{showDetails ? <Cards_Details vPan={cardInfo.cardDetails.responseCardIdentifier.vPan} /> : null}*/}
                                        </TouchableOpacity>
                                    );
                                })

                            }


                            {cardDetails ? null :
                                <View style={style.addButton}>
                                    <AddCardButton title={'Add New Card'} onPress={addNewCard}/>
                                </View>
                            }

                        </ScrollView></View>}
            {cardDetails ? <Cards_Details vPan={vPan}/> : null}
            {/*{cardDetailsProp ? null :*/}
            {/*  <View style={style.addButton}><AddCardButton title={"Add New Card"} onPress={goBack} /></View>}*/}
            {/*</PageContainer>*/}
            {/*{cardDetails ? <LastTransactionList modalRef={modalRef2} /> :*/}
            {/*  <TapAndPay modalRef={modalRef} txnListStatus={transactionsListStatus} />}*/}
            {/*<TapAndPay modalRef={modalRef} txnListStatus={transactionsListStatus}/>*/}

        </CardDetailsContext.Provider>
            {cardDetails ?
                <Cards_Info
                    cardInfo={{cardName: 'string', cardNumber: 'string', expirationDate: 'string', cvv: 'string'}}
                    modalRef={modalRef3}/> :
                <TapAndPay modalRef={modalRef} txnListStatus={transactionsListStatus}/>}
        </>

    );
};



