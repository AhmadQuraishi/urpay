// @flow
import * as React from 'react';
import {View, TouchableOpacity} from 'react-native';
import style from './_style';
import Text from '../../components/Text';
import {AppStyles} from '../../App.style';
import {useTranslation} from 'react-i18next';
import Icon from '../../components/Icons';

type Props = {
    title: string,
    seeAllAction?: ()=>void,
    style?: any,
};
export const Dashboard_HeaderText = (props: Props): any => {
    const {t} = useTranslation();
    return (
        <View style={[style.headers, props.style]}>
            <Text size={5} weight={'bold'} style={{color: AppStyles.base_color_4}}>{props.title}</Text>
            {
                typeof props.seeAllAction === 'function' &&
                <TouchableOpacity onPress={props.seeAllAction}>
                    <Icon name={'Expand'} width={20} height={20} fill={AppStyles.primary_color_3}/>
                </TouchableOpacity>
            }
        </View>
    );
};
