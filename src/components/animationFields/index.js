// @flow
import * as React from 'react';
import {Animated, TextInput} from 'react-native';
import {useRef} from "react";
import style from './style.scss';

type Props = {
    count: number
};
type State = {
    focusedId: number,
    data: Array<number>,

};

export class AnimationsFields extends React.Component<Props, State> {
    animationVariables: [];
    wrongAnimation = new Animated.Value(0);
    mountAnimation = new Animated.Value(0);

    constructor(props) {
        super(props);
        this.state = {
            focusedId: 0,
            data: new Array(this.props.count).fill(null)
        }
    }

    componentDidMount(): * {
        const animationsList = [];
        for (let x = 0; x < this.props.count; x++) {
            animationsList[x] = new Animated.Value(x === 0 ? 1 : 0);
        }
        this.animationVariables = animationsList;
    }

    render() {
        return (
            <Animated.View style={[style.mainContainer, {
                opacity: this.mountAnimation,
                transform: [{
                    translateX: this.wrongAnimation.interpolate({
                        inputRange: [0, 0.33, 0.66, 1],
                        outputRange: [0, -20, 20, 0]
                    })
                }]
            }]}>
                <Animated.View style={[styles.passcodeStyle, {
                    opacity: fieldEditable > 1 ? 1 : 0.5,
                    transform: [{
                        scale: _animationValue1.interpolate({
                            inputRange: [0, 1],
                            outputRange: [1, 2]
                        })
                    }]
                }]}>
                    <TextInput ref={_otp1Ref} caretHidden={true} maxLength={1}
                               editable={fieldEditable === 1 || prevFieldEditable === 1}
                               onFocus={onFocus.bind(this, 1)}
                               onChangeText={onInputChange.bind(this, 1)} style={style.inputField} blurOnSubmit={false}
                               autoFocus={true} keyboardType={'numeric'}/>
                </Animated.View>
                <Animated.View style={[styles.passcodeStyle, {
                    opacity: fieldEditable > 2 ? 1 : 0.5,
                    transform: [{
                        scale: _animationValue2.interpolate({
                            inputRange: [0, 1],
                            outputRange: [1, 2]
                        })
                    }]
                }]}>
                    <TextInput ref={_otp2Ref} caretHidden={true} onKeyPress={checkDelete.bind(this, 2)}
                               editable={fieldEditable === 2 || prevFieldEditable === 2} maxLength={1}
                               onFocus={onFocus.bind(this, 2)}
                               onChangeText={onInputChange.bind(this, 2)} style={style.inputField} blurOnSubmit={false}
                               keyboardType={'numeric'}/>
                </Animated.View>
                <Animated.View style={[styles.passcodeStyle, {
                    opacity: fieldEditable > 3 ? 1 : 0.5,
                    transform: [{
                        scale: _animationValue3.interpolate({
                            inputRange: [0, 1],
                            outputRange: [1, 2]
                        })
                    }]
                }]}>
                    <TextInput ref={_otp3Ref} caretHidden={true} maxLength={1} onKeyPress={checkDelete.bind(this, 3)}
                               editable={fieldEditable === 3 || prevFieldEditable === 3}
                               onFocus={onFocus.bind(this, 3)}
                               onChangeText={onInputChange.bind(this, 3)} style={style.inputField} blurOnSubmit={false}
                               keyboardType={'numeric'}/>
                </Animated.View>
                <Animated.View style={[styles.passcodeStyle, {
                    opacity: fieldEditable > 4 ? 1 : 0.5,
                    transform: [{
                        scale: _animationValue4.interpolate({
                            inputRange: [0, 1],
                            outputRange: [1, 2]
                        })
                    }]
                }]}>
                    <TextInput ref={_otp4Ref} caretHidden={true} maxLength={1} onKeyPress={checkDelete.bind(this, 4)}
                               editable={fieldEditable === 4 || prevFieldEditable === 4}
                               onFocus={onFocus.bind(this, 4)}
                               onChangeText={onInputChange.bind(this, 4)} style={style.inputField} blurOnSubmit={false}
                               keyboardType={'numeric'}/>
                </Animated.View>
            </Animated.View>
        );
    };
};
