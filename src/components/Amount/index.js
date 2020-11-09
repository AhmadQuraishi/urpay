// @flow
import * as React from 'react';
import {View, StyleSheet} from 'react-native';
import style from './style';
import Text from "../Text";
import {AppStyles} from "../../App.style";
import {Util} from "../../util";

type Props = {
    amount: number,
    currency?: string,
    amountStyle: Object,
    currencyStyle: Object
};
export const Amount = (props: Props) => {
    return (
        <View style={style.mainContainer}>
            <Text weight={'bold'} size={16} style={[style.amount, props.amountStyle]}>{props.amount}</Text>
            <Text weight={'light'} size={4} style={[style.currency, props.currencyStyle]}>{props.currency}</Text>
        </View>
    );
};

Amount.defaultProps = {
    currency: 'SAR'
}
