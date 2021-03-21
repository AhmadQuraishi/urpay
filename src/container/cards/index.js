// @flow
import * as React from 'react';
import {
    Text,
    RefreshControl,
    StyleSheet,
    View,
    ScrollView,
    Animated,
    TouchableOpacity,
    Dimensions,
    Platform,
} from 'react-native';
import {useTranslation} from 'react-i18next';
import {AppHeader} from '../../components/AppHeader';
import {Cards_CreditCard2} from '../../components/Cards.CreditCard2';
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
import {LastTransactionList} from '../cards.transactionList';
import {Cards_Info} from '../cards.info';
import {Cards_Pockets} from '../cards.pockets';
import {PrivateRoutes} from '../../routes/RoutesList';
import SetComingSoon from '../../redux/redux.actions/setShowComingSoon';
import {Cards_BalanceCardsSelection} from '../../components/Cards.BalanceCardsSelection';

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
    const [heightHead, setHeightHead] = React.useState(80);
    const [showCardDetails, setShowCardDetails] = React.useState(false);
    const [vPan, setvPan] = React.useState(null);
    const [cardDetails, setCardDetails] = React.useState(false);
    const [cardDetailsProp, setCardDetailsProp] = React.useState(null);
    const modalRef = React.useRef();
    const modalRef2 = React.useRef();
    const modalRef3 = React.useRef();
    const disableTxnModalSlider = React.useRef(false);
    const [top, setTop] = React.useState(0);
    const [left, setLeft] = React.useState(null);
    const [topCards, setTopCards] = React.useState(0);
    const [topDetails, setTopDetails] = React.useState(-40);
    const [length, setLength] = React.useState(0);
    const [priority, setPriority] = React.useState();
    const [refreshing, setRefreshing] = React.useState(false);


    React.useEffect(() => {
        const unsubscribe = props.navigation.addListener('focus', () => {
            // dispatch(SetIsTabsShowing(true))
            setCardDetails(false);
            setHeightHead(80);
            setTop(0);
            setTopDetails(-40);
            setvPan(null);
            setData(null);
            setDisabled(false);
            setAnimationListTransform([]);
            setAnimationListOpacity([]);
            setCardDetailsProp(null);
            setLeft(null);
            setPriority(null);
            dispatch(SetIsTabsShowing(true));
        });

        callAPI(0);
        return unsubscribe();
    }, []);

    const callAPI = async (pageNumber = 0) => {
        try {
            const response = await API.API_Calls.Cards.getCardsListInquiry(
                {consumerId: reduxState.UserDetails.consumerId},
            );


            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
            } else {
                API.setHeaderData({cardsToken: response.body.cardsListToken});
                const newData = Util.Functions.SortSectionListOnTitle(pageNumber === 0 ? [] : data, response.body.cardDetailsList);
                setData(newData);
                console.log('response.body.cardDetailsList[0]_______________________');
                console.log(response.body.cardDetailsList[0]);
                console.log('response.body.cardDetailsList[0]_______________________');
                startAnimation(newData.length);
            }
            if (response.body.cardDetailsList.length === 1) {
                setTopDetails(160);
                setLength(80);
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
        setvPan(cardVpan);

        try {
            const response = await API.API_Calls.Cards.getCardsDetails({
                cardId: cardVpan,
                customerCode: reduxState.UserDetails.consumerId,
            });
            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
            } else {
                setCardDetails(response.body);
                setCardDetailsProp({
                    earned: response.body.accountDetailsList[0].accountDetails.availableBalance,
                    renewedOn: response.body.cardDetailsList[0].cardDetails.expiryDate,
                    cardStatus: response.body.cardDetailsList[0].cardDetails.cardStatus,
                });
                dispatch(SetIsTabsShowing(false));
            }
        } catch (e) {
            dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        }
    };

    const startAnimation = (lengthOfAnimation: number) => {
        const transformArray = [];
        const opacityArray = [];
        const transformArray2 = [];
        const opacityArray2 = [];
        const xSize = 0;
        let ySize = 40;
        for (let x = 0; x < lengthOfAnimation; x++) {
            transformArray.push(new Animated.ValueXY({x: 0, y: 40}));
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
            ySize = ySize + 100;
            setTop(ySize);
        }
        setAnimationListTransform(transformArray);
        setAnimationListOpacity(opacityArray);
        Animated.parallel(transformArray2).start();
        Animated.parallel(opacityArray2).start();
    };


    const addNewCard = () => {
        props.navigation.push(PrivateRoutes.CARDS.ADD_NEW);
    };

    const goBack = () => {
        props.navigation.reset({index: 0, routes: [{name: 'Cards'}]});
    };
    const benefits = () => {
        dispatch(SetComingSoon(true));
        return;
    };

    const transferAction = (vpan) => {
        // dispatch(SetComingSoon(true));
        props.navigation.push(PrivateRoutes.CARDS.WALLET_TO_WALLET_TRANFER, {vpan: vpan});
    };

    const transactionsListStatus = (isEmpty: booelan) => {
        if (isEmpty === false) {
            disableTxnModalSlider.current = true;
        }
    };

    const onRefresh = async () => {
        console.log(cardDetails);
        if (cardDetails === false) {
            setRefreshing(true);
            await callAPI(0);
            setRefreshing(false);

        }
    };

    const moveCard = async (index, vPanCard, priority) => {

        // bindActionCreators({ SetIsTabsShowing}, dispatch);
        // dispatch(SetIsTabsShowing(false))
        await getCardDetails(vPanCard);
        setRefreshing(false);
        setHeightHead(200);
        setTopCards(-60);
        setTop(50);

        // console.log("__________________PRIORITY PLEASE WORK__________________");
        // console.log(priority);
        setPriority(priority);

        if (length === 1) {
            setTop(120);

        }
        setLeft({icon: 'Back', action: navigateToList, label: t('general.urPayCards')});
        //setShowDetails(true);
        const transformArray = [];
        const opacityArray = [];
        console.log(index);


        for (let x = 0; x < data.length; x++) {

            transformArray.push(Animated.spring(animationListTransform[index], {
                toValue: {x: 0, y: 40 - (68 * index)},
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


    const closeCardDetails = () => {
        setShowCardDetails(false);
    };

    const navigateToList = () => {
        dispatch(SetIsTabsShowing(true));
        props.navigation.reset({index: 0, routes: [{name: PrivateRoutes.CARDS.CARDS_LIST}]});

    };
    const closeInfo = () => {
        if (showCardDetails) {
            setShowCardDetails(false);
        }
    };
    const cardProduct = (cardProductCode) => {

        const label = Util.Constants.PRODUCTS[cardProductCode];
        return (<View><Text style={{
            fontSize: 18,
            fontWeight: '600', color: 'white', alignSelf: 'center', marginBottom: 20,
        }}>{label}</Text></View>);
    };
    return (
        <>
            <ScrollView contentContainerStyle={{
                paddingBottom: top + AppStyles.tabs_height,
                backgroundColor: AppStyles.body_bg_color_4,
            }} showsVerticalScrollIndicator={false}
                        ref={scrollRef}
                        refreshControl={<RefreshControl style={{backgroundColor: AppStyles.body_bg_color_1}}
                                                        tintColor={Util.Functions.IsIOS() ? '#fff' : AppStyles.primary_color_2}
                                                        colors={[Util.Functions.IsIOS() ? '#fff' : AppStyles.primary_color_2]}
                                                        refreshing={refreshing}
                                                        onRefresh={onRefresh}/>}
            >
                {/*<PageContainer withPadding={false} style={style.pageContainer}>*/}
                <Card_Header leftIcon={left}
                             rightIcon={{action: benefits, label: t('general.benefits')}} height={heightHead}>
                    {
                        cardDetails && cardDetails.accountDetailsList.length > 1 ? <>
                            {/*<View*/}
                            {/*  style={{ zIndex: 3 }}>{cardProduct(cardDetails.cardDetailsList[0].cardProduct.productCode)}</View>*/}
                            <Cards_BalanceCardsSelection
                                cardsList={cardDetails.accountDetailsList.map(card => ({
                                        amt: card.accountDetails.availableBalance,
                                        currency: card.accountDetails.currency.alphaCode,
                                        actionText: 'Transfer',
                                        label: 'Available Limit',
                                        action: transferAction.bind(this, vPan),
                                    }),
                                )}/></> : null
                    }
                    {
                        cardDetails?.accountDetailsList?.length === 1 &&
                        <Cards_BalanceCards amt={cardDetails.accountDetailsList[0].accountDetails.availableBalance}
                                            label={'Available Limit'}
                                            action={transferAction.bind(this, vPan)}
                                            actionText={'Transfer'}/>
                    }
                </Card_Header>
                <CardDetailsContext.Provider value={{cardDetails: cardDetails}}>
                    {
                        data === null ?
                            <ActivityIndicator/>
                            :
                            (data.length ? <>
                                {/*//  contentContainerStyle={{ height: 200 * data.length}}
                                   */}
                                {/*  <ScrollView  showsVerticalScrollIndicator={false}*/}
                                {/*              ref={scrollRef}>*/}
                                {/*<View style={style.cardContainer}>*/}
                                {
                                    animationListTransform.map((card, index) => {
                                            const cardInfo = data[index];
                                            const vPanCard = cardInfo.cardDetails.responseCardIdentifier.vPan;
                                            const priority = cardInfo.accountDetailsList[0].accountDetails.priority;
                                            const maskedPan = cardInfo.cardDetails.responseCardIdentifier.maskedPan;

                                            {
                                                console.log(cardInfo.accountDetailsList[0]);
                                            }
                                            {
                                                console.log('_____________________________________');
                                            }
                                            return (
                                                <>
                                                    {/*<TouchableOpacity onPress={() => moveCard(index, vPanCard)}*/}
                                                    {/*                  disabled={disabled}>*/}
                                                    <Animated.View style={{
                                                        opacity: animationListOpacity[index],
                                                        transform: card.getTranslateTransform(),
                                                        top: topCards,
                                                        marginTop: index === 0 || cardDetails ? 0 : -150,
                                                        zIndex: 1,
                                                    }} key={index}>
                                                        <TouchableOpacity
                                                            onPress={() => moveCard(index, vPanCard, priority)}
                                                            disabled={disabled}>


                                                            <Cards_CreditCard2 type={'VISA'}
                                                                               cardNum={cardInfo.cardDetails.responseCardIdentifier.vPan}
                                                                               userName={cardInfo.cardDetails.embossingName}
                                                                               maskPan={cardInfo.cardDetails.responseCardIdentifier.maskedPan}
                                                                               style={style.cards} key={index}
                                                                               cardDetails={cardDetailsProp}
                                                                               onDetailsPress={navigateToDetails}
                                                            />

                                                            {cardDetails ? null :
                                                                <Cards_Pockets cardInfo={cardInfo}
                                                                               cardStatus={cardInfo.cardDetails.cardStatus}
                                                                               cardType={cardInfo.cardDetails.userData}
                                                                               cardProdact={cardInfo.cardProduct.productCode}
                                                                               accountDetailsList={cardInfo.accountDetailsList}/>}
                                                        </TouchableOpacity>
                                                    </Animated.View>
                                                    {/*{showDetails ? <Cards_Details vPan={cardInfo.cardDetails.responseCardIdentifier.vPan} /> : null}*/}
                                                    {/*</TouchableOpacity>*/}
                                                    {/*{cardDetails ? null : <Cards_Pockets availableBalance={cardInfo.cardDetails} />}*/}
                                                </>
                                            );
                                        },
                                    )
                                }
                                {
                                    cardDetails ? null :
                                        <View style={[style.addButton, {top: top, paddingBottom: 20}]}>
                                            <AddCardButton top={top} title={'Add New Card'} onPress={addNewCard}/>
                                        </View>
                                }
                                {/*{cardDetails ? <Cards_Details vPan={vPan} /> : null}*/}
                                {/*{cardDetails ? <Cards_Details vPan={vPan} /> : null}*/}
                            </> : <></>)
                    }
                    {
                        cardDetails ?
                            <Cards_Details navigation={props.navigation} vPan={vPan} cardDetails={cardDetails}
                                           top={topDetails} priority={priority} setPriority={setPriority}/> : null
                    }
                </CardDetailsContext.Provider>
                {/*{cardDetails ? <Index modalRef={modalRef2}*/}
                {/*                                    cardId={cardDetails.cardDetailsList[0].cardDetails.responseCardIdentifier.vPan} /> :*/}
                {/*  null}*/}
                {/*<TapAndPay modalRef={modalRef} txnListStatus={transactionsListStatus} />*/}
                {/*{*/}
                {/*    (cardDetails && showCardDetails) ? <Cards_Info close={closeCardDetails} cardInfo={{*/}
                {/*        cardName: cardDetails.cardDetailsList[0].cardDetails.embossingName,*/}
                {/*        cardNumber: cardDetails.cardDetailsList[0].cardDetails.responseCardIdentifier.vPan,*/}
                {/*        expirationDate: cardDetails.cardDetailsList[0].cardDetails.expiryDate,*/}
                {/*        cvv: "string",*/}
                {/*    }} modalRef={modalRef3} modalRef2={modalRef2} onStateChange={closeInfo} /> : null*/}
                {/*}*/}
            </ScrollView>
            {
                (cardDetails && showCardDetails) ? <Cards_Info close={closeCardDetails} cardInfo={{
                    cardName: cardDetails.cardDetailsList[0].cardDetails.embossingName,
                    cardNumber: cardDetails.cardDetailsList[0].cardDetails.responseCardIdentifier.vPan,
                    expirationDate: cardDetails.cardDetailsList[0].cardDetails.expiryDate,
                    cvv: 'string',
                }} modalRef={modalRef3} modalRef2={modalRef2} onStateChange={closeInfo}/> : null}

            {
                cardDetails && !(showCardDetails) && (cardDetails.cardDetailsList[0].cardProduct.productCode !== '0002') ?
                    <LastTransactionList modalRef={modalRef2}
                                         cardId={cardDetails.cardDetailsList[0].cardDetails.responseCardIdentifier.vPan}
                                         cardDetails={cardDetails}/>
                    : null
            }
        </>

    );
};



