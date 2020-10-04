// @flow
import * as React from 'react';
import {View, ScrollView, Animated, PanResponder, Dimensions} from "react-native";
import style from './style';
import {AppHeader} from "../../components/AppHeader";
import Text from "../../components/Text";
import {Balance} from "./balance";
import {Loyalty} from "./loyalty";
import {DashboardActionCard} from "../../components/dashboardActionCard";
import {AppStyles} from "../../App.style";
import {UserLevel} from "../../components/UserLevel_Tier";
import {Savings} from "./savings";
import {Promotions} from "../../components/Promotions";
import Icon from "../../components/Icons";

type Props = {};
export const Dashboard = (props: Props) => {
    const yAnimatedValue = React.useRef(new Animated.Value(0)).current;
    const _deviceHeight = React.useRef(Dimensions.get('window').width).current;
    /**
     * Will be used on android only
     * @type {unknown}
     */
    const menuToggle = React.useCallback(() => {
        props.navigation.toggleDrawer();
    }, []);

    const onScroll = React.useCallback(({nativeEvent}) => {
        console.log(nativeEvent);
    }, []);

    const mainHeaderAnimation = React.useRef({
        height: yAnimatedValue.interpolate({
            inputRange: [0, 50],
            outputRange: [AppStyles.header_height + 150, AppStyles.header_height + 60],
            extrapolate: 'clamp'
        })
    }).current;

    const userNameAnimation = React.useRef({
        opacity: yAnimatedValue.interpolate({
            inputRange: [50, 100],
            outputRange: [1, 0]
        }),
        transform: [{
            translateX: yAnimatedValue.interpolate({
                inputRange: [0, 50],
                outputRange: [0, 30],
                extrapolate: 'clamp'
            })
        }, {
            translateY: yAnimatedValue.interpolate({
                inputRange: [0, 50],
                outputRange: [0, -28],
                extrapolate: 'clamp'
            })
        }]
    }).current;

    const lineSeparatorAnimation = React.useRef({
        opacity: yAnimatedValue.interpolate({inputRange: [0, 50], outputRange: [1, 0]}),
        transform: [{
            translateY: yAnimatedValue.interpolate({
                inputRange: [0, 50],
                outputRange: [0, -28],
                extrapolate: 'clamp'
            })
        }]
    }).current;

    const scrollViewAnimation = React.useRef({}).current;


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
            <Animated.View style={[style.mainContainer, mainHeaderAnimation]}>
                <AppHeader headerText={''} leftIcon={{icon: 'side-menu', action: menuToggle}}
                           animateValue={yAnimatedValue}
                           rightIcon={[{icon: 'Chat', action: menuToggle}, {
                               icon: 'Notifications',
                               action: menuToggle
                           }, {icon: 'Profile', action: menuToggle}]}/>
                <Animated.Text style={[style.userName, userNameAnimation]}>
                    Good Morning Ali
                </Animated.Text>
                <Animated.View style={[style.lineSeparator, lineSeparatorAnimation]}/>
                <Balance animationValue={yAnimatedValue}/>
            </Animated.View>
            <View style={{position:'absolute',right:-55,top:200,zIndex:10}}>
                <Icon name={'RightSide'} width={100} height={_deviceHeight+100}/>
            </View>
            <View style={{height: "100%"}}>
                <ScrollView scrollEnabled={true} showsVerticalScrollIndicator={false}
                            onScroll={Animated.event([{nativeEvent: {contentOffset: {y: yAnimatedValue}}}], {listener: ({nativeEvent}) => console.log(nativeEvent)})}
                            scrollEventThrottle={1}
                            style={{marginTop: -20, paddingTop: 210, backgroundColor: AppStyles.header_bg_color_1}}>
                    <Loyalty/>
                    <View style={style.lastContainer}>
                        <View style={style.pagePadding}>
                            <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                                <DashboardActionCard icon={'SendMoney'} label={'Send Money'}/>
                                <DashboardActionCard icon={'RequestMoney'} label={'Request Money'}/>
                                <DashboardActionCard icon={'Cards'} label={'Cards'}/>
                            </View>
                            <View style={{flexDirection: 'row', justifyContent: 'space-between', marginTop: 5}}>
                                <DashboardActionCard icon={'BillPayment'} label={'Bill Payments'}/>
                                <DashboardActionCard icon={'GovPayments'} label={'Government Payments'}/>
                                <DashboardActionCard icon={'MarketPlace'} label={'Market Place'}/>
                            </View>
                        </View>
                        <View style={style.pagePadding}>
                            <UserLevel level={2}/>
                        </View>
                        <Promotions promotions={[{
                            img: 'https://miro.medium.com/max/1836/1*NzLGpAE4V7LJCfibfgIlHA@2x.png',
                            text_1: 'Top Up now and get 2% cashback',
                            text_2: 'for Card purchases'
                        }, {
                            img: 'https://miro.medium.com/max/1836/1*NzLGpAE4V7LJCfibfgIlHA@2x.png',
                            text_1: 'Discover',
                            text_2: 'Get More'
                        }]}/>
                        <View style={style.pagePadding}>
                            <Savings/>
                            <Savings/>
                            <Savings/>
                            <Savings/>
                            <Savings/>
                        </View>

                    </View>
                </ScrollView>
            </View>
        </>

    );
};
