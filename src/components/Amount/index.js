// @flow
import * as React from 'react';
import {View, StyleSheet} from 'react-native';
import style from './style';
import Text from '../Text';
import {AppStyles} from '../../App.style';
import {Util} from '../../util';

type Props = {
    amount: number,
    currency?: string,
    amountSize: number,
    currencySize: number,
    amountStyle: Object,
    currencyStyle: Object,
    isNumberBold: boolean
};
export const Amount = (props: Props) => {
    return (
        <View style={style.mainContainer}>
            <Text weight={props.isNumberBold === true ? 'bold' : 'regular'} size={props.amountSize}
                  style={[style.amount, props.amountStyle]}>{props.amount}</Text>
            <Text weight={'light'} size={props.currencySize}
                  style={[style.currency, props.currencyStyle]}>{props.currency}</Text>
        </View>
    );
};

Amount.defaultProps = {
    currency: 'SAR',
    amountSize: 16,
    currencySize: 4,
    isNumberBold: true,
};
