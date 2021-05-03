import React from 'react';
import {View, TouchableOpacity} from 'react-native';
import style from './style';

type Props = {
    style?: *,
    onPress: ()=>void,
    setRef: (ref: any)=>void,
}

const Card = (props: Props) => {
    const {style: customStyle} = props;

    const setRef = (ref) => {
        if (typeof props.setRef === 'function') {
            props.setRef(ref);
        } else {
            return null;
        }
    };

    if (props.onPress) {
        return (
            <TouchableOpacity  {...props} ref={setRef} style={[style.mainContainer, customStyle]}
                               onPress={props.onPress}>
                {props.children}
            </TouchableOpacity>
        );

    } else {
        return (
            <View {...props} style={[style.mainContainer, customStyle]}>
                {props.children}
            </View>
        );
    }
};


export default Card;
