// @flow
import * as React from 'react';
import {View, Animated, TouchableWithoutFeedback} from 'react-native';
import style from './style';
import {AppStyles} from '../../../App.style';
import Text from '../../Text';

type Props = {
    id: string,
    isSelected: boolean,
    onPress(id: string): void,
    label: string,
    size?: number,
    color: string,
    style?: any,
};
export const RadioButton_Item = (props: Props): * => {
    const animationRef = React.useRef(new Animated.Value(0)).current;
    const mainSize = React.useRef(props.size).current;
    const smallSize = React.useRef(props.size - 10).current;

    React.useEffect(() => {
        Animated.timing(animationRef, {
            toValue: props.isSelected ? 1 : 0,
            duration: 250,
            useNativeDriver: true,
        }).start();
    }, [props.isSelected]);

    return (
        <TouchableWithoutFeedback onPress={props.onPress.bind(this, props.id)} hitSlop={{top: 10, bottom: 10}}>
            <View style={[{flexDirection: 'row', alignItems: 'center', marginBottom: 15}, props.style]}>
                <View style={[style.mainItemContainer, {
                    height: mainSize,
                    width: mainSize,
                    borderRadius: mainSize / 2,
                    alignItems: 'center',
                    justifyContent: 'center',
                }]}>
                    <Animated.View style={[
                        {
                            width: smallSize,
                            height: smallSize,
                            borderRadius: smallSize / 2,
                            backgroundColor: props.color,
                        },
                        {
                            transform: [{scale: animationRef}],
                        },
                    ]}/>
                </View>
                <Text size={props.size * 0.2} style={{marginLeft: 5}}>{props.label}</Text>
            </View>
        </TouchableWithoutFeedback>
    );
};

RadioButton_Item.defaultProps = {
    size: 30,
    color: AppStyles.primary_color_2,
};
