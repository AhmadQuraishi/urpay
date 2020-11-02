// @flow
import * as React from 'react';
import {View, ActivityIndicator as Loader} from 'react-native';


type Props = {};
export const ActivityIndicator = (props: Props) => {
    return (
        <Loader {...props}/>
    );
};
