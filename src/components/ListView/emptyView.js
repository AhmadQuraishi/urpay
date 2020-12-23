// @flow
import * as React from 'react';
import {View} from 'react-native';
import Text from '../Text';

type Props = {

};
export const EmptyView = (props: Props) => {
    return (
        <View>
            <Text style={{textAlign:'center'}}>Empty View</Text>
        </View>
    );
};
