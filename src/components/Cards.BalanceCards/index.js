// @flow
import * as React from 'react';
import {View} from 'react-native';
import style from './style';
import {BlurContainer} from '../BlurContainer';
import {Amount} from '../Amount';
import {Util} from '../../util';
import Text from '../Text';
import {AppStyles} from '../../App.style';
import Button from '../Button';
import {useTranslation} from 'react-i18next';

export type BalanceCardType = {
    amt: number,
    currency?: string,
    label: string,
    action: ()=>void,
    actionText: string,
    style?: any,
    solidBackGround:boolean
};
export const Cards_BalanceCards = (props: BalanceCardType) => {
    const {t} = useTranslation();
    const contentColor = AppStyles.base_color_10;
    const formatAmt = (): [number, number] => {
        const moneyFormatted = Util.Functions.MoneyFormat(props.amt);
        return (moneyFormatted.split('.'));
    };
    return (
        <View style={[style.mainContainer, props.style]}>
            <BlurContainer blurAmount={5} style={[style.innerContainer,{backgroundColor: props.solidBackGround&&!Util.Functions.IsIOS()?`rgba(0, 0, 0, 0.9)`:`rgba(0, 0, 0, 0.4)`}]}/>
            <View style={style.column}>
                <View style={style.amountContainer}>
                    <Text size={8} weight={'bold'}
                          style={{
                              color: contentColor,
                              marginRight: 8,
                          }}>{props.currency ? props.currency : t('general.sar')}</Text>
                    <Amount amount={`${formatAmt()[0]}.`} amountStyle={{color: contentColor}}
                            currencyStyle={{color: contentColor, marginLeft: -5}} currencySize={4}
                            amountSize={12}
                            currency={formatAmt()[1]}/>
                </View>
                <View>
                    <Text weight={'light'} size={3} style={{color: '#fff'}}>
                        {props.label}
                    </Text>
                </View>
            </View>
            <View style={style.column}>
                <Button label={props.actionText}
                        style={{
                            width: 120,
                            height: 35,
                            borderColor: `rgba(255, 255, 255, 0.4)`,
                        }}
                        action={props.action} type={'quaternary'}/>
            </View>
        </View>
    );
};
