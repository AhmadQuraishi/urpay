// @flow
import * as React from 'react';
import {View} from 'react-native';
import Text from '../Text';
import {useTranslation} from 'react-i18next';

type Props = {};
export const EmptyView = (props: Props) => {
    const {t} = useTranslation();
    return (
        <View>
            <Text style={{textAlign: 'center'}}>{t('general.noRecordFound')}</Text>
        </View>
    );
};
