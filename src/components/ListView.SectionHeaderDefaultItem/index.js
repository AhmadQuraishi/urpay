// @flow
import * as React from 'react';
import {View} from 'react-native';
import Text from '../Text';

type Props = {
    label: string,
};
export const ListView_SectionHeaderDefault = (props: Props) => {
    return (
        <View>
            <Text size={4} weight={'regular'}>{props.label}</Text>
        </View>
    );
};
