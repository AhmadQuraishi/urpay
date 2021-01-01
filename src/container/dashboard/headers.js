// @flow
import * as React from 'react';
import {View} from 'react-native';
import style from './_style';
import Text from '../../components/Text';
import {AppStyles} from '../../App.style';
import {useTranslation} from 'react-i18next';

type Props = {
    title: string,
    seeAllAction?: ()=>void,
    style?: any,
};
export const Dashboard_Headers = (props: Props): any => {
    const {t} = useTranslation();
    return (
        <View style={[style.headers, props.style]}>
            <Text size={5} weight={'regular'} style={{color: AppStyles.base_color_1}}>{props.title}</Text>
            <Text size={3} weight={'regular'} style={{color: AppStyles.primary_color_2}}>
                {t('dashboard.seeAll')}
            </Text>
        </View>
    );
};
