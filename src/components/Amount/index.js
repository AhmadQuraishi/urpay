// @flow
import * as React from 'react';
import {View, StyleSheet} from 'react-native';
import Text from "../Text";
import {AppStyles} from "../../App.style";
import {Util} from "../../util";

type Props = {
    amount: number,
    currency: string,
    amountStyle: Object,
    currencyStyle: Object
};
export const Amount = (props: Props) => {
    return (
        <View style={style.mainContainer}>
            <Text style={[style.amount, props.amountStyle]}>{props.amount}</Text>
            <Text style={[style.currency,props.currencyStyle]}>{props.currency}</Text>
        </View>
    );
};

const style = StyleSheet.create({
    mainContainer: {
        flexDirection: 'row'
    },
    amount: {
        color: AppStyles.font_white,
        marginRight:5,
        fontSize: Util.Functions.FontSize(13)
    },
    currency: {
        color: AppStyles.font_white,
        fontSize: Util.Functions.FontSize(8)
    }
})

Amount.defaultProps = {
    currency: 'SAR'
}
