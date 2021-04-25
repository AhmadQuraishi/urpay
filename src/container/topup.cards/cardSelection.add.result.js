// @flow
import * as React from 'react';
import {AppState, View} from 'react-native';
import Text from '../../components/Text';
import {AppStyles} from '../../App.style';

type Props = {

};
export const _AddCardResult = (props: Props) => {
    return (
        <View>
            <Text weight={'bold'} color={AppStyles.base}/>
        </View>
    );
};
