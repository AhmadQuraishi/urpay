// @flow
import * as React from 'react';
import {View, Dimensions, Image} from 'react-native';
import Icon from '../Icons';
import {AppStyles} from '../../App.style';
import {Util} from '../../util';


type Props = {};
export const Splashscreen = (props: Props) => {
    const {height, width} = Util.Functions.GetDeviceDimensions();

    return (
        <View style={{
            justifyContent: 'center',
            alignItems: 'center',
            height: height,
            width: width,
            backgroundColor: AppStyles.primary_color_2,
        }}>
            <Icon name={'Animation_Splashscreen'} style={{height: width * 0.45, width: width * 0.45}}/>
        </View>
    );
};
