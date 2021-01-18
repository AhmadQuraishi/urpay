// @flow
import * as React from 'react';
import {View} from 'react-native';
import Text from '../Text';
import {useTranslation} from 'react-i18next';
import Icon from '../Icons';
import {Util} from '../../util';

type Props = {};
export const EmptyView = (props: Props) => {
    const {t} = useTranslation();
    const {height, width} = Util.Functions.GetDeviceDimensions();
    return (
        <View style={{width:'100%', height:'100%', alignItems:'center', justifyContent:'center'}}>
            <Icon name={'Animation_EmptyTxnView'} style={{width:width*0.8, height:width*0.8}} />
            <Text size={7} style={{textAlign: 'center'}}>{t('general.messages.10')}</Text>
        </View>
    );
};
