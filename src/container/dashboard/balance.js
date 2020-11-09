// @flow
import * as React from 'react';
import {Animated, Platform} from 'react-native'
import _style from './_style';
import {Amount} from "../../components/Amount";
import Button from "../../components/Button";
import {AppStyles} from "../../App.style";
import {useSelector} from "react-redux";
import {Util} from "../../util";
import Text from "../../components/Text";

type Props = {
    animationValue: *,
    topUpPress: ()=>void,
};
export const Balance = (props: Props):* => {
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
                    outputRange: [0, -80],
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
                    outputRange: [0, -90],
                    extrapolate: 'clamp'
                })
            }]
        }
    ).current;


    return (
        <Animated.View style={[_style.amountContainer]}>
            <Animated.View style={[mainViewAnimation]}>
                <Amount amount={Util.Functions.MoneyFormat(UserDetails.balance)} amountStyle={_style.amountStyle}
                        currencyStyle={_style.amountStyle}/>
                <Text withAnimation={true} size={5} weight={'light'} style={[_style.balanceLabel, totalBalanceLabelAnimation]}>Total Balance</Text>
            </Animated.View>
            <Animated.View style={[{
                width: 100,
                backgroundColor: AppStyles.header_bg_color_1,
                alignItems: 'flex-end'
            }, topUpButtAnimation]}>
                <Button label={'Add Money'} type={"secondary"} action={props.topUpPress}
                        style={_style.topUpButt}
                        fontStyle={_style.topUpButtFont}/>
            </Animated.View>
        </Animated.View>
    );
};
