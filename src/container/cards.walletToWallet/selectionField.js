// @flow
import * as React from 'react';
import {View, TouchableOpacity} from 'react-native';
import style from './style';
import {AppStyles} from '../../App.style';
import Text from '../../components/Text';
import Flag from 'react-native-flags';

type Props = {
    label: string,
    countryCode: string,
    currency: string,
    onClick: ()=>void,
};
export const Cards_WalletToWallet_SelectionField = (props: Props) => {
    return (
        <TouchableOpacity onPress={props.onClick} style={{flexDirection: 'column'}}>
            <Text size={5} weight={'regular'} style={[style.label]}>
                {props.label}
            </Text>
            <View style={style.field}>
                <Flag size={24} code={props.countryCode} type={'flat'} style={{marginRight: 10}}/>
                <Text weight={'bold'} size={5} style={AppStyles.base_color_1}>
                    {props.currency}
                </Text>
            </View>
        </TouchableOpacity>
    );
};
