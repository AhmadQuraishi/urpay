// @flow
import * as React from 'react';
import {View} from 'react-native';
import {Promotions} from '../../components/Promotions';

type Props = {

};
export const Dashboard_Promotions = (props: Props) => {
    return (
        <View>
            <Promotions promotions={[]}/>
        </View>
    );
};
