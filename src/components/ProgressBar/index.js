// @flow
import * as React from 'react';
import {View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import style from './style';

type Props = {
    startColor: string,
    endColor: string,
    percentage: any,
};
export const ProgressBar = (props: Props) => {
    return (
        <View style={[style.mainContainer]}>
            <LinearGradient colors={['#3d6dd9', '#53BFA2']} start={{x: 0, y: 0}} end={{x: 1, y: 0}}
                            style={{width: props.percentage || '100%', height: '100%', transform: [{translateX: props.transformX || 0}]}}/>
        </View>
    );
};
