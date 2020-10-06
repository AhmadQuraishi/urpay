// @flow 
import React, {useState, useEffect, useRef, useImperativeHandle} from 'react';
import {View, TextInput, Animated} from 'react-native';
import style from './OTPInputField.scss';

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

    const [fieldEditable, setFieldEditable] = useState('otp1');
    const [prevFieldEditable, setPrevFieldEditable] = useState('otp1');

    const clearInputs = () => {
        console.log('Inside clear');
        _otp1Ref.current.clear();
        _otp2Ref.current.clear();
        _otp3Ref.current.clear();
        _otp4Ref.current.clear();

        _animationValue4.setValue(0);
    };

    const errorAnimation = () => {
        return new Promise((resolve) => {
            Animated.loop(Animated.timing(_wrongAnimation, {
                toValue: 1,
                duration: 250,
                useNativeDriver: false
            }), {iterations: 2}).start(() => {
                clearInputs();
                return resolve();
            });

        })


    };

    const onInputChange = async (type, value) => {
        switch (type) {
            case 'otp1':
                otp1.current = value;
                setFieldEditable('otp2');
                break;
            case 'otp2':
                otp2.current = value;
                setPrevFieldEditable('otp2');
                setFieldEditable('otp3');
                break;
            case 'otp3':
                otp3.current = value;
                setPrevFieldEditable('otp3');
                setFieldEditable('otp4');
                break;
            case 'otp4':
                otp4.current = value;
                props.submit(`${otp1.current}${otp2.current}${otp3.current}${otp4.current}`);
                //call the API
                break;
        }
    };

    useEffect(() => {
        switch (fieldEditable) {
            case 'otp1':
                _otp1Ref.current.focus();
                break;
            case 'otp2':
                _otp2Ref.current.focus();
                break;
            case 'otp3':
                _otp3Ref.current.focus();
                break;
            case 'otp4':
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
            case 'otp1':
                Animated.parallel([
                    Animated.timing(_animationValue2, {toValue: 0, duration: 250, useNativeDriver: true}),
                    Animated.timing(_animationValue3, {toValue: 0, duration: 250, useNativeDriver: true}),
                    Animated.timing(_animationValue4, {toValue: 0, duration: 250, useNativeDriver: true}),
                    Animated.timing(_animationValue1, {toValue: 1, duration: 250, useNativeDriver: true})

                ]).start();
                break;
            case 'otp2':
                Animated.parallel([
                    Animated.timing(_animationValue1, {toValue: 0, duration: 250, useNativeDriver: true}),
                    Animated.timing(_animationValue3, {toValue: 0, duration: 250, useNativeDriver: true}),
                    Animated.timing(_animationValue4, {toValue: 0, duration: 250, useNativeDriver: true}),
                    Animated.timing(_animationValue2, {toValue: 1, duration: 250, useNativeDriver: true})

                ]).start();
                break;
            case 'otp3':
                Animated.parallel([
                    Animated.timing(_animationValue1, {toValue: 0, duration: 250, useNativeDriver: true}),
                    Animated.timing(_animationValue2, {toValue: 0, duration: 250, useNativeDriver: true}),
                    Animated.timing(_animationValue4, {toValue: 0, duration: 250, useNativeDriver: true}),
                    Animated.timing(_animationValue3, {toValue: 1, duration: 250, useNativeDriver: true})

                ]).start();
                break;
            case 'otp4':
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
                case 'otp2':
                    _otp1Ref.current.clear();
                    setPrevFieldEditable('otp2');
                    setFieldEditable('otp1');
                    break;
                case 'otp3':
                    _otp2Ref.current.clear();
                    setPrevFieldEditable('otp3');
                    setFieldEditable('otp2');
                    break;
                case 'otp4':
                    _otp3Ref.current.clear();
                    setPrevFieldEditable('otp4');
                    setFieldEditable('otp3');
                    break;
            }
        }
    }

    const clearFields = async () => {
        setPrevFieldEditable('otp4');
        setFieldEditable('otp1');
        await errorAnimation();
        setPrevFieldEditable('otp4');
        setFieldEditable('otp1');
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
            <Animated.View style={{
                transform: [{
                    scale: _animationValue1.interpolate({
                        inputRange: [0, 1],
                        outputRange: [1, 1.2]
                    })
                }]
            }}>
                <TextInput ref={_otp1Ref} caretHidden={true} maxLength={1}
                           editable={fieldEditable === 'otp1' || prevFieldEditable === 'otp1'}
                           onFocus={onFocus.bind(this, 'otp1')}
                           onChangeText={onInputChange.bind(this, 'otp1')} style={style.inputField} blurOnSubmit={false}
                           autoFocus={true} keyboardType={'numeric'}/>
            </Animated.View>
            <Animated.View style={{
                transform: [{
                    scale: _animationValue2.interpolate({
                        inputRange: [0, 1],
                        outputRange: [1, 1.2]
                    })
                }]
            }}>
                <TextInput ref={_otp2Ref} caretHidden={true} onKeyPress={checkDelete.bind(this, 'otp2')}
                           editable={fieldEditable === 'otp2' || prevFieldEditable === 'otp2'} maxLength={1}
                           onFocus={onFocus.bind(this, 'otp2')}
                           onChangeText={onInputChange.bind(this, 'otp2')} style={style.inputField} blurOnSubmit={false}
                           keyboardType={'numeric'}/>
            </Animated.View>
            <Animated.View style={{
                transform: [{
                    scale: _animationValue3.interpolate({
                        inputRange: [0, 1],
                        outputRange: [1, 1.2]
                    })
                }]
            }}>
                <TextInput ref={_otp3Ref} caretHidden={true} maxLength={1} onKeyPress={checkDelete.bind(this, 'otp3')}
                           editable={fieldEditable === 'otp3' || prevFieldEditable === 'otp3'}
                           onFocus={onFocus.bind(this, 'otp3')}
                           onChangeText={onInputChange.bind(this, 'otp3')} style={style.inputField} blurOnSubmit={false}
                           keyboardType={'numeric'}/>
            </Animated.View>
            <Animated.View style={{
                transform: [{
                    scale: _animationValue4.interpolate({
                        inputRange: [0, 1],
                        outputRange: [1, 1.2]
                    })
                }]
            }}>
                <TextInput ref={_otp4Ref} caretHidden={true} maxLength={1} onKeyPress={checkDelete.bind(this, 'otp4')}
                           editable={fieldEditable === 'otp4' || prevFieldEditable === 'otp4'}
                           onFocus={onFocus.bind(this, 'otp4')}
                           onChangeText={onInputChange.bind(this, 'otp4')} style={style.inputField} blurOnSubmit={false}
                           keyboardType={'numeric'}/>
            </Animated.View>
        </Animated.View>
    );
});
