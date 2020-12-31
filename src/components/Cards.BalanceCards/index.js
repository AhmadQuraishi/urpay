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

type Props = {
    amt: number,
    label: string,
    action: ()=>void,
    actionText: string,
};
export const Cards_BalanceCards = (props: Props) => {
    const contentColor = AppStyles.base_color_10;
    const formatAmt = (): [number, number] => {
        const moneyFormatted = Util.Functions.MoneyFormat(props.amt);
        return (moneyFormatted.split('.'));
    };
    return (
        <View style={style.mainContainer}>
            <BlurContainer blurAmount={100} style={{
                position: 'absolute',
                width: '100%',
                height: '100%',
                top: 0,
                left: 0,
                opacity: 0.6,
            }}/>
            <View style={style.column}>
                <View>
                    <View style={{flexDirection: 'row', alignItems: 'flex-end'}}>
                        <Text size={8} weight={'bold'} style={{color: contentColor, marginRight: 8}}>SAR</Text>
                        <Amount amount={`${formatAmt()[0]}.`} amountStyle={{color: contentColor}}
                                currencyStyle={{color: contentColor, marginLeft: -5}} currencySize={4} amountSize={12}
                                currency={formatAmt()[1]}/>
                    </View>
                    <View>
                        <Text size={4} style={{color: '#fff'}}>
                            {props.label}
                        </Text>
                    </View>
                </View>
            </View>
            <View style={style.column}>
                <Button label={props.actionText}
                        style={{
                            maxWidth: 120,
                            height: 35,
                            borderColor: `rgba(255, 255, 255, 0.4)`,
                        }}
                        action={props.action} type={'quaternary'}/>
            </View>
        </View>
    );
};
