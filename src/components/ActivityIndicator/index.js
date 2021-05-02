// @flow
import * as React from 'react';
import {View, ActivityIndicator as Loader} from 'react-native';
import {Util} from '../../util';
import {AppStyles} from '../../App.style';


type Props = {
    color?: string,
    size?: 'large' | 'small',
};
export const ActivityIndicator = (props: Props) => {
    const isIOS = Util.Functions.IsIOS();
    return (
        <Loader size={props.size} color={AppStyles.primary_color_3} {...props}/>
    );
};

ActivityIndicator.defaultProps = {
    size: 'small',
};
