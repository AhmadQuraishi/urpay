// @flow
import * as React from 'react';
import {Animated, RefreshControl, ScrollView, View} from 'react-native';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useDispatch, useSelector} from 'react-redux';
import {Dashboard_Tier} from './tier';
import {Util} from '../../util';
import {AppStyles} from '../../App.style';
import {SetIsTabsShowing} from '../../redux/redux.actions/setIsMenuShow';
import {Dashboard_NotificationPermission} from './notificationPermission';
import {DashboardHeader} from './header';
import Text from '../../components/Text';
import {Dashboard_Accounts} from './accounts';
import {Dashboard_Banner} from './banner';
import {Dashboard_Summary} from './summary';
import {TopupOptions} from '../topup.options';
import CardNew from "../../components/CardNew";
// import firebase from "firebase";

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
    const topupRef = React.useRef();
    //used to show and hide txn list
    const modalRef = React.useRef();
    // const dispatch =

    // Initialize Firebase
    React.useEffect(()=>{

        // const config = {
        //     apiKey: "AIzaSyBa4DlyvSx1yxyebmWvzbvC7s3UqmrqIOA",
        //     authDomain: "cloud-messaging-86581.firebaseapp.com",
        //     databaseURL: "https://cloud-messaging-86581-default-rtdb.firebaseio.com/",
        //     projectId: "cloud-messaging-86581",
        //     storageBucket: "cloud-messaging-86581.appspot.com",
        //     messagingSenderId: "594438218163",
        //     appId: ":594438218163:android:c28cb4e1960892a73a6bc6",
        //     // measurementId: MEASUMENT_ID,
        // };
        // // firebase.initializeApp(config);
        // if (!firebase.apps.length) {
        //     firebase.initializeApp(config);
        // }else {
        //     firebase.app(); // if already initialized, use that one
        // }


    },[]);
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
    const transactionsListStatus = (isEmpty: boolean) => {
        if (isEmpty === false) {
            disableTxnModalSlider.current = true;
        }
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
                <Dashboard_Banner/>
                <Dashboard_Accounts topupRef={topupRef}/>
                <Dashboard_Summary/>
                {/*<Dashboard_QuickTransfers/>*/}
                {/*<Dashboard_MarketPlace/>*/}
                {/*<Dashboard_Promotions/>*/}
                {/*<CardNew onPress={()=>{}} cardNum={"8765234509874321"}*/}
                {/*         expireyDate={"Tue May 04 2021 14:47:02 GMT+0300 (+03)"}*/}
                {/*         cardHolderName={"Modhi Aldughaiyem"} securityCode={"343"}/>*/}
            </ScrollView>
            {/*<Dashboard_TransactionsList modalRef={modalRef} txnListStatus={transactionsListStatus}/>*/}
        </>
    );
};
