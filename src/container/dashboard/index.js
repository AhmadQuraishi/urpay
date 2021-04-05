// @flow
import * as React from 'react';
import {View, ScrollView, RefreshControl} from 'react-native';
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

type Props = {};
export const Dashboard = (props: Props): any => {
    const currentOffset = React.useRef(0);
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

    const handleScroll = ({nativeEvent}) => {
        const {layoutMeasurement, contentOffset, contentSize} = nativeEvent;
        // const scrollPosition = contentOffset.y;
        // const reachedToTheEnd = layoutMeasurement.height + contentOffset.y >= contentSize.height - 0;
    };


    const panResponder =
        PanResponder.create({
            onMoveShouldSetPanResponder: (evt, state) => {
                return true
            },
            onPanResponderGrant: (evt, state) => {
                if (yAnimatedValue._value > 10) {
                    yAnimatedValue.setOffset(10);
                    return;
                }
                if (yAnimatedValue._value < 0) {
                    yAnimatedValue.setOffset(0);
                    return;
                }
                yAnimatedValue.setOffset(yAnimatedValue._value);
            },
            onPanResponderMove: (evt, state) => {
                const offset = yAnimatedValue._offset;
                yAnimatedValue.setValue(-state.dy);
            },

            onPanResponderRelease: (evt, state) => {
                //This is very important line
                const offset = yAnimatedValue._offset;
                yAnimatedValue.flattenOffset();


                const yDistance = -state.dy;
                console.log(offset);
                switch (Math.abs(Math.round(offset))) {
                    case 0:
                        if (yDistance < 0) {
                            //scroll down - nothing
                            yAnimatedValue.setValue(0);
                        } else {
                            if (yDistance > 5) {
                                // yAnimatedValue.setValue(10);
                                Animated.spring(yAnimatedValue, {
                                    toValue: 10,
                                    tension: 1
                                }).start();
                            } else {
                                // yAnimatedValue.setValue(5);
                                Animated.spring(yAnimatedValue, {
                                    toValue: 5,
                                    tension: 1
                                }).start();
                            }
                        }
                        break;
                    case 5:
                        if (yDistance > 0) {
                            // yAnimatedValue.setValue(5);
                            Animated.spring(yAnimatedValue, {
                                toValue: 10,
                                tension: 1
                            }).start();
                        } else {
                            // yAnimatedValue.setValue(-5);
                            Animated.spring(yAnimatedValue, {
                                toValue: 0,
                                tension: 1
                            }).start();
                        }
                        break;
                    case 10:
                        if (yDistance > 0) {
                            yAnimatedValue.setValue(10);
                        } else {
                            if (yDistance < -5) {
                                // yAnimatedValue.setValue(-10);
                                Animated.spring(yAnimatedValue, {
                                    toValue: 0,
                                    tension: 1
                                }).start();
                            } else {
                                // yAnimatedValue.setValue(-5);
                                Animated.spring(yAnimatedValue, {
                                    toValue: 5,
                                    tension: 1
                                }).start();
                            }
                        }
                        break;
                }


            }
        })

    return (
        <>
            <ScrollView horizontal={false} pagingEnabled={false} bounces={true} scrollEventThrottle={16}
                        onScroll={handleScroll}
                        refreshControl={<RefreshControl style={{backgroundColor: AppStyles.body_bg_color_1}}
                                                        tintColor={Util.Functions.IsIOS() ? '#fff' : AppStyles.primary_color_2}
                                                        colors={[Util.Functions.IsIOS() ? '#fff' : AppStyles.primary_color_2]}
                                                        refreshing={refreshing}
                                                        onRefresh={onRefresh}/>}
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={{
                            paddingBottom: 200 + AppStyles.tabs_height,
                            backgroundColor: AppStyles.body_bg_color_4,
                        }}>
                <Dashboard_TopSection/>
                {
                    reduxState.UserDetails.isNotificationAlertShowing &&
                    <Dashboard_NotificationPermission/>
                }
                {
                    reduxState.UserDetails.wallets[0].tier !== Util.Constants.TIERS_LIST.C &&
                    <Dashboard_Tier/>
                }
                <Dashboard_QuickTransfers/>
                <Dashboard_MarketPlace/>
                <Dashboard_Promotions/>
            </ScrollView>
            <Dashboard_TransactionsList modalRef={modalRef} txnListStatus={transactionsListStatus}/>
        </>
    );
};
