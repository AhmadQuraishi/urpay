// @flow
import * as React from 'react';
import {View, Animated, TouchableOpacity} from 'react-native';
import Icon from '../Icons';
import {AppStyles} from '../../App.style';

type Props = {
    color?: string,
    id: string,
    size?: number,
    isActive: boolean,
    onClick: ()=>void,
};
export const CheckBox = (props: Props) => {
    const animationRef = React.useRef(new Animated.Value(0)).current;

    React.useEffect(() => {
        if (props.isActive === true) {
            Animated.spring(animationRef, {
                toValue: 1,
                useNativeDriver: true,
            }).start();
        } else {
            Animated.spring(animationRef, {
                toValue: 0,
                useNativeDriver: true,
            }).start();
        }
    }, [props.isActive]);

    return (
        <TouchableOpacity onPress={props.onClick} style={{
            width: props.size,
            height: props.size,
            borderRadius: props.size / 2,
            borderColor: props.color,
            borderWidth: props.isActive === true ? 0 : 1,
        }}>
            <Animated.View
                style={{
                    alignItems: 'center', justifyContent: 'center',
                    width: props.size, height: props.size, borderRadius: props.size / 2,
                    backgroundColor: props.color,
                    transform: [
                        {scale: animationRef},
                    ],
                }}>
                <Icon name={'TickMark'} fill={'#fff'} width={props.size / 1.5} height={props.size / 1.5}/>
            </Animated.View>
        </TouchableOpacity>
    );
};

CheckBox.defaultProps = {
    color: AppStyles.primary_color_2,
    size: 20,
};
