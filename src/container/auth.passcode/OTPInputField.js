// @flow
import React, {useState, useEffect, useRef, useImperativeHandle} from 'react';
import {View, TextInput, Animated, StyleSheet} from 'react-native';
import style from './OTPInputField.scss';
import {AppStyles} from "../../App.style";
import {Util} from "../../util";

type Props = {
    submit: (otpNumber: number)=>void,
};
export const OTPInputField = React.forwardRef((props: Props, ref) => {
    const _otp1Ref = useRef();
    const _otp2Ref = useRef();
    const _otp3Ref = useRef();
    const _otp4Ref = useRef();

    const _animationValue1 = useRef(new Animated.Value(1)).current;
    const _animationValue2 = useRef(new Animated.Value(0)).current;
    const _animationValue3 = useRef(new Animated.Value(0)).current;
    const _animationValue4 = useRef(new Animated.Value(0)).current;
    const _wrongAnimation = useRef(new Animated.Value(0)).current;
    const _mountAnimation = useRef(new Animated.Value(0)).current;

    const otp1 = useRef(null);
    const otp2 = useRef(null);
    const otp3 = useRef(null);
    const otp4 = useRef(null);

    const [fieldEditable, setFieldEditable] = useState(1);
    const [prevFieldEditable, setPrevFieldEditable] = useState(1);

    const clearInputs = () => {
        _otp1Ref.current.clear();
        _otp2Ref.current.clear();
        _otp3Ref.current.clear();
        _otp4Ref.current.clear();

        _animationValue4.setValue(0);
    };

    const errorAnimation = (withAnimation: boolean) => {

        return new Promise((resolve) => {
            Animated.loop(Animated.timing(_wrongAnimation, {
                toValue: 1,
                duration: withAnimation? 250:1,
                useNativeDriver: false
            }), {iterations: 2}).start(() => {
                clearInputs();
                return resolve();
            });

        })
    };

    const onInputChange = async (type, value) => {
        console.log('---->', type, value);
        switch (type) {
            case 1:
                otp1.current = value;
                setFieldEditable(2);
                break;
            case 2:
                otp2.current = value;
                setPrevFieldEditable(2);
                setFieldEditable(3);
                break;
            case 3:
                otp3.current = value;
                setPrevFieldEditable(3);
                setFieldEditable(4);
                break;
            case 4:
                otp4.current = value;
                props.submit(`${otp1.current}${otp2.current}${otp3.current}${otp4.current}`);
                //call the API
                break;
            default:
                otp1.current = value;
                setFieldEditable(2);
        }
    };

    useEffect(() => {
        switch (fieldEditable) {
            case 1:
                _otp1Ref.current.focus();
                break;
            case 2:
                _otp2Ref.current.focus();
                break;
            case 3:
                _otp3Ref.current.focus();
                break;
            case 4:
                _otp4Ref.current.focus();
                break;
        }
    }, [fieldEditable]);

    //mount animation
    useEffect(() => {
        Animated.timing(_mountAnimation, {toValue: 1, duration: 500, useNativeDriver: false}).start();
    }, []);

    const onFocus = (type) => {
        switch (type) {
            case 1:
                Animated.parallel([
                    Animated.timing(_animationValue2, {toValue: 0, duration: 250, useNativeDriver: true}),
                    Animated.timing(_animationValue3, {toValue: 0, duration: 250, useNativeDriver: true}),
                    Animated.timing(_animationValue4, {toValue: 0, duration: 250, useNativeDriver: true}),
                    Animated.timing(_animationValue1, {toValue: 1, duration: 250, useNativeDriver: true})

                ]).start();
                break;
            case 2:
                Animated.parallel([
                    Animated.timing(_animationValue1, {toValue: 0, duration: 250, useNativeDriver: true}),
                    Animated.timing(_animationValue3, {toValue: 0, duration: 250, useNativeDriver: true}),
                    Animated.timing(_animationValue4, {toValue: 0, duration: 250, useNativeDriver: true}),
                    Animated.timing(_animationValue2, {toValue: 1, duration: 250, useNativeDriver: true})

                ]).start();
                break;
            case 3:
                Animated.parallel([
                    Animated.timing(_animationValue1, {toValue: 0, duration: 250, useNativeDriver: true}),
                    Animated.timing(_animationValue2, {toValue: 0, duration: 250, useNativeDriver: true}),
                    Animated.timing(_animationValue4, {toValue: 0, duration: 250, useNativeDriver: true}),
                    Animated.timing(_animationValue3, {toValue: 1, duration: 250, useNativeDriver: true})

                ]).start();
                break;
            case 4:
                Animated.parallel([
                    Animated.timing(_animationValue1, {toValue: 0, duration: 250, useNativeDriver: true}),
                    Animated.timing(_animationValue2, {toValue: 0, duration: 250, useNativeDriver: true}),
                    Animated.timing(_animationValue3, {toValue: 0, duration: 250, useNativeDriver: true}),
                    Animated.timing(_animationValue4, {toValue: 1, duration: 250, useNativeDriver: true})
                ]).start();
                break;
        }

    };

    const checkDelete = (type: string, {nativeEvent}) => {
        if (nativeEvent.key === 'Backspace') {
            switch (type) {
                case 2:
                    _otp1Ref.current.clear();
                    setPrevFieldEditable(2);
                    setFieldEditable(1);
                    break;
                case 3:
                    _otp2Ref.current.clear();
                    setPrevFieldEditable(3);
                    setFieldEditable(2);
                    break;
                case 4:
                    _otp3Ref.current.clear();
                    setPrevFieldEditable(4);
                    setFieldEditable(3);
                    break;
            }
        }
    }

    const clearFields = async (withAnimation: boolean = true) => {
        setPrevFieldEditable(4);
        setFieldEditable(1);
        await errorAnimation(withAnimation);
        setPrevFieldEditable(4);
        setFieldEditable(1);
    };

    useImperativeHandle(ref, () => (
        {
            clearFields: clearFields
        }

    ));

    return (
        <Animated.View style={[style.mainContainer, {
            opacity: _mountAnimation,
            transform: [{
                translateX: _wrongAnimation.interpolate({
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
});


const styles = StyleSheet.create({
    passcodeStyle: {
        backgroundColor: "#fff",
        width: 10,
        height: 10,
        borderRadius: 10 / 2,
    }
})

