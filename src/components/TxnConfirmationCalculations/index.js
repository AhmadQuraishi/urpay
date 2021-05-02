// @flow
import * as React from 'react';
import {View} from 'react-native';
import style from './style';
import Text from '../Text';
import {AppStyles} from '../../App.style';
import {Amount} from '../Amount';
import {Util} from '../../util';
import { Button_Icon } from "../Button.Icon";
import FormBody from "../FormBody";

type Props = {
    data: { label: string, value: string, type?: 'normal' | 'amount', isTotal?: boolean, currency?: string }[],
    childrenPosition: 'before' | 'after',
    children: *
};
export const TxnConfirmationCalculations = (props: Props): * => {
    return (
        <View style={style.mainContainer}>



            {
                props.childrenPosition === 'before' && props.children
            }
            {
                props.data.map((x, index) => (
                    <View key={index} style={style.row}>
                        <Text size={6} weight={x.isTotal === true ? 'bold' : 'regular'}
                              color={x.isTotal === true ? AppStyles.base_color_1 : AppStyles.base_color_4}>
                            {x.label}
                        </Text>
                        {
                            x.type === 'amount' ?
                                <Amount amount={Util.Functions.MoneyFormat(x.value)} isNumberBold={true}
                                        currency={x.currency || Util.Constants.CURRENCIES_LIST.SAR}
                                        amountSize={6} currencySize={1}/>
                                :
                                <Text size={6} weight={x.isTotal === true ? 'bold' : 'regular'}
                                      color={AppStyles.base_color_1}>
                                    {x.value}
                                </Text>
                        }

                    </View>
                ))
            }
            {
                props.childrenPosition === 'after' && props.children
            }
        </View>
    );
};

TxnConfirmationCalculations.defalutProps = {
    childrenPosition: 'after',
};
