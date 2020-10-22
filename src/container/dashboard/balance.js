// @flow
import * as React from 'react';
import {View, Animated, Platform} from 'react-native'
import style from './style';
import {Amount} from "../../components/Amount";
import Text from "../../components/Text";
import StandardButton from "../../components/buttons/Button";
import {AppStyles} from "../../App.style";
import {useSelector} from "react-redux";
import {Util} from "../../util";

type Props = {
    animationValue: number,
    topUpPress: ()=>void,
};
export const Balance = (props: Props) => {
    const {UserDetails} = useSelector(state => state);
    const mainViewAnimation = React.useRef(
        {
            transform: [{
                translateX: props.animationValue.interpolate({
                    inputRange: [0, 50, 100],
                    outputRange: [0, 0, Platform.OS === 'ios' ? 0 : 30],
                    extrapolate: 'clamp'
                })
            }, {
                translateY: props.animationValue.interpolate({
                    inputRange: [0, 100],
                    outputRange: [0, -90],
                    extrapolate: 'clamp'
                })
            }]
        }
    ).current

    const totalBalanceLabelAnimation = React.useRef({
        opacity: props.animationValue.interpolate({
            inputRange: [50, 100],
            outputRange: [1, 0]
        })
    }).current;

    const topUpButtAnimation = React.useRef(
        {
            transform: [{
                translateY: props.animationValue.interpolate({
                    inputRange: [0, 100],
                    outputRange: [0, -95],
                    extrapolate: 'clamp'
                })
            }]
        }
    ).current;


    return (
        <Animated.View style={[style.amountContainer]}>
            <Animated.View style={[mainViewAnimation]}>
                <Amount amount={Util.Functions.MoneyFormat(UserDetails.balance)} amountStyle={style.amountStyle}/>
                <Animated.Text style={[style.balanceLabel, totalBalanceLabelAnimation]}>Total Balance</Animated.Text>
            </Animated.View>
            <Animated.View style={[{
                width: 100,
                backgroundColor: AppStyles.header_bg_color_1,
                alignItems: 'flex-end'
            }, topUpButtAnimation]}>
                <StandardButton label={'Add Money'} shape={'square'} color={"secondary"} action={props.topUpPress}
                                style={style.topUpButt}
                                fontStyle={style.topUpButtFont}/>
            </Animated.View>
        </Animated.View>
    );
};
