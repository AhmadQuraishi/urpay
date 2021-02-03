// @flow
import * as React from 'react';
import {View, Animated} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import style from './style';
import {AppStyles} from '../../App.style';

type Props = {
    style?: any,
    startColor: string,
    endColor: string,
    percentage: any,
};
export const ProgressBar = (props: Props) => {
    const animation = React.useRef(new Animated.Value(0)).current;

    React.useEffect(() => {
        Animated.timing(animation, {
            toValue: parseInt(props.percentage),
            duration: 200,
            useNativeDriver: false,
        }).start();
    }, [props.percentage]);

    return (
        <LinearGradient colors={[props.startColor,props.endColor]} start={{x: 0, y: 0}} end={{x: 1, y: 0}}
                        style={[style.mainContainer, {
                            width: '100%',
                        }, props.style]}>
            <Animated.View
                style={[style.progressBar, {
                    width: animation.interpolate({
                        inputRange: [0, 100],
                        outputRange: ['100%', '0%'],
                    }),
                }]}>

            </Animated.View>
        </LinearGradient>
    );
};

ProgressBar.defaultProps = {
    startColor:AppStyles.gradiant_color_2[0],
    endColor:AppStyles.gradiant_color_2[1]
};
