// @flow
import * as React from 'react';
import {Animated, StyleSheet, TextInput, TouchableWithoutFeedback} from 'react-native';
import {useRef} from "react";
import style from './style.scss';
import type {PasscodeInputFieldsType} from "../../util/types";



type State = {
    animationVariables: any,
    passcode: string
};
class AnimationsFields extends React.Component<PasscodeInputFieldsType, State> {
    static defaultProps = {
        count: 4,
        animateOnClear:true
    }

    inputRef = React.createRef();
    animationVariables: Array<Object> = [];
    wrongAnimation = new Animated.Value(0);
    mountAnimation = new Animated.Value(0);

    constructor(props) {
        super(props);
        this.state = {
            animationVariables: [],
            passcode: "",
        }
    }

    componentDidMount(): * {
        //create animations fields variables
        const animationsList = [];
        for (let x = 0; x < this.props.count; x++) {
            animationsList[x] = new Animated.Value(x === 0 ? 1 : 0);
        }

        //set animation fields in the state and start mount animation.
        this.setState({
            animationVariables: animationsList,
        }, () => {
            Animated.timing(this.mountAnimation, {toValue: 1, duration: 500, useNativeDriver: false}).start();
        })

    }


    /**
     * called when the user start typing. when the user will type we have to animation all the fields
     * we will make the current input view bigger and the rest will be smaller
     * @param value
     * @returns {Promise<void>}
     */
    onInputChange: * = async (value): * => {
        const animationList = []
        // loop over all fields views and create animation for each one based on the field status(active or not)
        for (let x = 0; x < this.props.count; x++) {
            animationList.push(
                Animated.timing(this.state.animationVariables[x], {
                    toValue: x === value.length ? 1 : 0,
                    duration: 250,
                    useNativeDriver: true
                })
            )
        }
        //start the animation in parallel
        Animated.parallel(animationList).start(() => {
            this.setState({passcode: value});
            if (value.length === this.props.count) {
                this.onSubmit(value);
            }
        });
    };

    inputPressed = () => {
        this.inputRef.current.focus();
    }

    onSubmit = async (data) => {
        try {
            await this.props.onSubmit(data);
        }catch (e){
            // will reject the promise in case we need to clear the fields.
            this.clearFields(true);
        }
    }

    clearFields: * = () => {
        this.setState({passcode: ""});
        //make first input view active
        Animated.timing(this.state.animationVariables[0], {
            toValue: 1,
            duration: 250,
            useNativeDriver: true
        }).start();

        //check if we have to do clear animation (shake animation)
        if (this.props.animateOnClear === true) {
            Animated.loop(Animated.timing(this.wrongAnimation, {
                toValue: 1,
                duration: 250,
                useNativeDriver: false
            }), {iterations: 2}).start();
        }
    }

    render() {
        return (
            <TouchableWithoutFeedback onPress={this.inputPressed}>
                <Animated.View style={[style.mainContainer, {
                    opacity: this.mountAnimation,
                    transform: [{
                        translateX: this.wrongAnimation.interpolate({
                            inputRange: [0, 0.33, 0.66, 1],
                            outputRange: [0, -20, 20, 0]
                        })
                    }]
                }]}>

                    {
                        this.state.animationVariables.map((animation, index) => {
                            return (
                                <Animated.View key={index} style={[styles.passcodeStyle, {
                                    opacity: this.state.passcode.length - 1 >= index ? 1 : 0.5,
                                    transform: [{
                                        scale: animation.interpolate({
                                            inputRange: [0, 1],
                                            outputRange: [1, 2]
                                        })
                                    }]
                                }]}/>
                            )
                        })
                    }
                    <TextInput ref={this.inputRef} caretHidden={true} maxLength={this.props.count}
                               editable={true} value={this.state.passcode}
                               onChangeText={this.onInputChange} style={style.inputField}
                               blurOnSubmit={false}
                               autoFocus={true} keyboardType={'numeric'}/>
                </Animated.View>
            </TouchableWithoutFeedback>
        );
    };
};

const styles = StyleSheet.create({
    passcodeStyle: {
        backgroundColor: "#fff",
        width: 10,
        height: 10,
        borderRadius: 10 / 2,
    }
})


export default AnimationsFields

