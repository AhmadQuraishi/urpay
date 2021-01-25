// @flow
import * as React from 'react';
import {View, ActivityIndicator as Loader} from 'react-native';
import {Util} from '../../util';
import {AppStyles} from '../../App.style';


type Props = {};
export const ActivityIndicator = (props: Props) => {
    const isIOS = Util.Functions.IsIOS();
    return (
        <Loader color={AppStyles.primary_color_2} {...props}/>
    );
};
