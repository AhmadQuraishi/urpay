// @flow
import * as React from 'react';
import {View, ScrollView, Animated} from "react-native";
import style from './style';
import {AppHeader} from "../../components/AppHeader";
import Text from "../../components/Text";
import {Balance} from "./balance";
import {Loyalty} from "./loyalty";
import {DashboardActionCard} from "../../components/dashboardActionCard";
import {AppStyles} from "../../App.style";
import {UserLevel} from "../../components/UserLevel_Tier";
import {Savings} from "./savings";

type Props = {};
export const Dashboard = (props: Props) => {
    const yAnimatedValue = React.useRef(new Animated.Value(0)).current;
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
            inputRange: [0, 10],
            outputRange: [AppStyles.header_height + 150, AppStyles.header_height + 60],
            extrapolate: 'clamp'
        })
    }).current;

    const userNameAnimation = React.useRef({
        opacity: yAnimatedValue.interpolate({
            inputRange: [5, 10],
            outputRange: [1, 0]
        }),
        transform: [{
            translateX: yAnimatedValue.interpolate({
                inputRange: [0, 5],
                outputRange: [0, 30],
                extrapolate: 'clamp'
            })
        }, {
            translateY: yAnimatedValue.interpolate({
                inputRange: [0, 5],
                outputRange: [0, -28],
                extrapolate: 'clamp'
            })
        }]
    }).current;

    const lineSeparatorAnimation = React.useRef({
        opacity: yAnimatedValue.interpolate({inputRange: [0, 5], outputRange: [1, 0]}),
        transform: [{
            translateY: yAnimatedValue.interpolate({
                inputRange: [0, 5],
                outputRange: [0, -28],
                extrapolate: 'clamp'
            })
        }]
    }).current;

    return (
        <View>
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

            <ScrollView onScroll={Animated.event([{nativeEvent: {contentOffset: {y: yAnimatedValue}}}])}
                        scrollEventThrottle={16} style={{marginTop: -20}}>
                <Loyalty/>
                <View style={style.lastContainer}>
                    <View>
                        <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                            <DashboardActionCard icon={'Profile'} label={'Send Money'}/>
                            <DashboardActionCard icon={'Dashboard'} label={'Send Money'}/>
                            <DashboardActionCard icon={'Dashboard'} label={'Send Money'}/>
                        </View>
                        <View style={{flexDirection: 'row', justifyContent: 'space-between', marginTop: 5}}>
                            <DashboardActionCard icon={'Profile'} label={'Send Money'}/>
                            <DashboardActionCard icon={'Dashboard'} label={'Send Money'}/>
                            <DashboardActionCard icon={'Dashboard'} label={'Send Money'}/>
                        </View>
                    </View>
                    <UserLevel level={2}/>
                    <Savings/>
                </View>
            </ScrollView>
        </View>

    );
};
