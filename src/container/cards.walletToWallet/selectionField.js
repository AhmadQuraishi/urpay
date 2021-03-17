// @flow
import * as React from 'react';
import {View, TouchableOpacity} from 'react-native';
import style from './style';
import {AppStyles} from '../../App.style';
import Text from '../../components/Text';
import Flag from 'react-native-flags';
import {Util} from '../../util';
import Icon from '../../components/Icons';
import {isWeb} from 'react-native-modalize/lib/utils/devices';

type Props = {
    maskedVpan: string,
    label: string,
    countryCode: string,
    currency: string,
    balance: string,
    isWallet: boolean,
    onClick: ()=>void,
};
export const Cards_WalletToWallet_SelectionField = (props: Props) => {
    return (
        <TouchableOpacity onPress={props.onClick} style={{flexDirection: 'column'}}>
            <Text size={5} weight={'regular'} style={[style.label]}>
                {props.label}
            </Text>
            <View style={style.field}>
                {
                    props.isWallet === null ?
                        <Text size={5} style={{color: AppStyles.base_color_5}}>Please select</Text>
                        :
                        <>
                            <View style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'center'}}>
                                <Flag size={24} code={props.countryCode} type={'flat'} style={{marginRight: 10}}/>
                                <Text weight={'bold'} size={5} style={AppStyles.base_color_1}>
                                    {props.currency}{' '}
                                    <Text weight={'light'} size={5} style={[AppStyles.base_color_1]}>
                                        {Util.Functions.MoneyFormat(props.balance)}
                                    </Text>
                                </Text>
                            </View>
                            <View>
                                {
                                    props.isWallet === true ?
                                        <Icon name={'URPay'} width={30} height={30} fill={AppStyles.primary_color_2}/> :
                                        <View style={{flexDirection: 'row', alignItems: 'center'}}>
                                            <Text size={3} weight={'light'}
                                                  style={{marginRight: 3}}>{props.maskedVpan}</Text>
                                            <Icon name={'Visa'} width={30} height={30}
                                                  fill={AppStyles.primary_color_2}/>
                                        </View>
                                }
                            </View>
                        </>
                }
            </View>
        </TouchableOpacity>
    );
};
