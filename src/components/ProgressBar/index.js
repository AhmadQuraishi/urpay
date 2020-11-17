// @flow
import * as React from 'react';
import {View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import style from './style';
import {AppStyles} from "../../App.style";

type Props = {
    style?: any,
    startColor: string,
    endColor: string,
    percentage: any,
};
export const ProgressBar = (props: Props) => {
    return (
        <View style={[style.mainContainer, props.style]}>
            <LinearGradient colors={AppStyles.gradiant_color_2} start={{x: 0, y: 0}} end={{x: 1, y: 0}}
                            style={{
                                width: props.percentage || '100%',
                                height: '100%',
                                transform: [{translateX: props.transformX || 0}]
                            }}/>
        </View>
    );
};
