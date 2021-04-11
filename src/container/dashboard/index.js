// @flow
import * as React from 'react';
import {View, ScrollView, RefreshControl, Animated} from 'react-native';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useDispatch, useSelector} from 'react-redux';
import {Dashboard_TopSection} from './topSection';
import {Dashboard_QuickTransfers} from './quickTransfers';
import {Dashboard_MarketPlace} from './marketPlace';
import {Promotions} from '../../components/Promotions';
import {Dashboard_Promotions} from './promotions';
import {Dashboard_TransactionsList} from './transactionList';
import {Dashboard_Tier} from './tier';
import {Util} from '../../util';
import {AppStyles} from '../../App.style';
import {SetIsTabsShowing} from '../../redux/redux.actions/setIsMenuShow';
import {Dashboard_NotificationPermission} from './notificationPermission';
import {DashboardHeader} from './header';
import {Banner} from '../../components/Banner';
import {CardsSlider} from '../../components/Cards.Slider';
import Text from '../../components/Text';
import {Cards_BalanceCards} from '../../components/Cards.BalanceCards';
import {Card_Main_Container} from '../../components/Card.Main.Container';

type Props = {};

const Contents = (props) => {
    return <View style={{width: '100%', height: 200}}>
        <Text>{props.counter}</Text>
    </View>;
};
export const Dashboard = (props: Props): any => {
    const currentOffset = React.useRef(0);
    const bannerSize = React.useRef(Util.Functions.GetDeviceDimensions().width - 50).current;
    const yAnimatedValue = React.useRef(new Animated.Value(0)).current;
    const dispatch = useDispatch();
    const reduxState: ReducerTypes = useSelector(state => state);
    const [refreshing, setRefreshing] = React.useState(false);
    const disableTxnModalSlider = React.useRef(false);
    //used to show and hide txn list
    const modalRef = React.useRef();
    // const dispatch =


    React.useEffect(() => {
        const unsubscribe = props.navigation.addListener('focus', () => {
            dispatch(SetIsTabsShowing(true));
        });
        return unsubscribe;
    }, []);

    const onRefresh = async () => {
        try {
            //todo check with business if we have to show an error message in case of not able to get data while refreshing
            setRefreshing(true);
            await Util.SharedProcess.GetWalletDetails(reduxState.UserDetails.wallets[0].id);
            setRefreshing(false);
        } catch (e) {
            setRefreshing(false);
        }
    };

    /**
     * used to check if the transaction list is empty, if yes then we are not going to show it in
     * scroll
     * @param isEmpty
     */
    const transactionsListStatus = (isEmpty: booelan) => {
        if (isEmpty === false) {
            disableTxnModalSlider.current = true;
        }
    };

    const ContentA = () => {
        return (
            <View style={{
                width: '100%',
                height: 250,
                alignItems: 'center',
                justifyContent: 'center',
            }}>
                <Text size={10} weight={'bold'} color={'red'}>
                    CONTENT - A
                </Text>
            </View>
        );
    };

    const ContentB = () => {
        return (
            <View style={{
                width: '100%',
                backgroundColor: 'blue',
                height: '100%',
                alignItems: 'center',
                justifyContent: 'center',
            }}>
                <Text size={10} weight={'bold'} color={'red'}>
                    CONTENT - A
                </Text>
            </View>
        );
    };

    const cardListContainer = () => {
        return (
            <Card_Main_Container style={{width: '100%', height: '100%'}} leftTitleBottom={'100.00'}
                                 leftTitleBottomExt={'SAR'} leftTitleTop={'Khaled Jabari'}
                                 rightTitleTop={'Testing'}/>
        );
    };

    return (
        <>
            <DashboardHeader animationVar={yAnimatedValue}/>
            <ScrollView horizontal={false} scrollEnabled={true} pagingEnabled={false} bounces={true}
                        scrollEventThrottle={16}
                        onScroll={Animated.event([{nativeEvent: {contentOffset: {y: yAnimatedValue}}}])}
                        refreshControl={<RefreshControl style={{backgroundColor: AppStyles.body_bg_color_4}}
                                                        tintColor={AppStyles.primary_color_2}
                                                        colors={[AppStyles.primary_color_2]}
                                                        refreshing={refreshing}
                                                        onRefresh={onRefresh}/>}
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={{
                            paddingBottom: 200 + AppStyles.tabs_height,
                            backgroundColor: AppStyles.body_bg_color_4,
                        }}>
                {/*<Dashboard_TopSection/>*/}
                {
                    reduxState.UserDetails.isNotificationAlertShowing &&
                    <Dashboard_NotificationPermission/>
                }
                {
                    reduxState.UserDetails.wallets[0].tier !== Util.Constants.TIERS_LIST.C &&
                    <Dashboard_Tier/>
                }
                <View style={{marginTop: 40}}/>
                <View style={{paddingHorizontal: AppStyles.page_padding}}>
                    <Banner
                        items={[
                            {
                                bg: 'https://media.istockphoto.com/photos/bright-blue-defocused-blurred-motion-abstract-background-picture-id1047234038?k=6&m=1047234038&s=612x612&w=0&h=O1lP8GIn46sboZL5bnMsznd4A1tRNJ7iXm1MMVh5I5c=',
                                text1: 'Name',
                                text2: 'N22',
                                bgType: 'img',
                            },
                            {
                                bg: AppStyles.gradiant_color_1,
                                text1: 'Name',
                                text2: 'N22',
                                bgType: 'color',
                            },
                            {
                                bg: 'https://cdn2.vectorstock.com/i/1000x1000/89/51/watercolor-grunge-colorful-banner-background-vector-19998951.jpg',
                                text1: 'Name',
                                text2: 'N22',
                                bgType: 'img',
                            },
                        ]}
                        style={{}} action={() => {
                    }}/>
                </View>
                <CardsSlider style={{marginTop:20}} cardHeight={120} cardsList={[
                    {id: 1, component: cardListContainer},
                    {id: 2, component: cardListContainer},
                    {id: 3, component: cardListContainer},
                    {id: 4, component: cardListContainer},
                ]}
                             contentList={[ContentA, Contents, Contents, Contents]}/>
                <Dashboard_QuickTransfers/>
                <Dashboard_MarketPlace/>
                {/*<Dashboard_Promotions/>*/}
            </ScrollView>
            {/*<Dashboard_TransactionsList modalRef={modalRef} txnListStatus={transactionsListStatus}/>*/}
        </>
    );
};
