// @flow
import * as React from 'react';
import {Animated, StyleSheet, TextInput} from 'react-native';
import {useRef} from "react";
import style from './style.scss';

type Props = {
    count: number,
    onSubmit: (values: string)=>void,
};
type State = {
    animationVariables: any,
    focusedId: number,
    refs: Array<any>,
    data: Array<any>,

};

class AnimationsFields extends React.Component<Props, State> {
    static defaultProps = {
        count: 4
    }
    animationVariables: Array<Object> = [];
    wrongAnimation = new Animated.Value(0);
    mountAnimation = new Animated.Value(0);

    constructor(props) {
        super(props);
        this.state = {
            focusedId: 0,
            refs: [],
            animationVariables: [],
            data: new Array(this.props.count).fill(null)
        }
    }

    componentDidMount(): * {
        const animationsList = [];
        const refsList = [];
        for (let x = 0; x < this.props.count; x++) {
            animationsList[x] = new Animated.Value(x === 0 ? 1 : 0);
            refsList[x] = React.createRef();
        }

        this.setState({
            animationVariables: animationsList,
            refs: refsList
        }, () => {
            Animated.timing(this.mountAnimation, {toValue: 1, duration: 500, useNativeDriver: false}).start();
        })

    }


    onInputChange: * = async (index, value): * => {
        const newData = [...this.state.data];
        newData[index] = value;
        if (index + 1 === this.props.count) {
            this.onSubmit(newData);
        } else {
            this.setState({data: newData, focusedId: index + 1}, () => {
                this.state.refs[index + 1].current.focus();
            });
        }
    };

    onFocus: * = (index: number): * => {
        const animationList = []
        for (let x = 0; x < this.props.count; x++) {
            animationList.push(
                Animated.timing(this.state.animationVariables[x], {
                    toValue: x === index ? 1 : 0,
                    duration: 250,
                    useNativeDriver: true
                })
            )
        }
        Animated.parallel(animationList).start();
    }

    checkDelete: * = (index: number, {nativeEvent}): * => {
        if (nativeEvent.key === 'Backspace' && index > 0) {
            const newData = [...this.state.data];
            newData[index] = null;
            this.setState({data: newData, focusedId: index - 1}, () => {
                this.state.refs[index - 1].current.clear();
                this.state.refs[index - 1].current.focus();
            });
        }
    }


    onSubmit = (data) => {
        this.props.onSubmit(data.join(''));
    }

    clearFields: * = (withAnimation: boolean) => {
        for (let x = 0; x < 4; x++) {
            this.state.refs[x].current.setNativeProps({text: null})
        }
        this.setState({
            data: new Array(this.props.count).fill(null),
            focusedId: 0
        }, () => {
            this.state.refs[0].current.focus();
        });

        if (withAnimation) {
            Animated.loop(Animated.timing(this.wrongAnimation, {
                toValue: 1,
                duration: 250,
                useNativeDriver: false
            }), {iterations: 2}).start();
        }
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
                {
                    this.state.animationVariables.map((animation, index) => {
                        return (
                            <Animated.View key={index} style={[styles.passcodeStyle, {
                                opacity: this.state.focusedId > index ? 1 : 0.5,
                                transform: [{
                                    scale: animation.interpolate({
                                        inputRange: [0, 1],
                                        outputRange: [1, 2]
                                    })
                                }]
                            }]}>
                                <TextInput ref={this.state.refs[index]} caretHidden={true} maxLength={1}
                                           editable={this.state.focusedId === index}
                                           onKeyPress={this.checkDelete.bind(this, index)}
                                           onFocus={this.onFocus.bind(this, index)}
                                           onChangeText={this.onInputChange.bind(this, index)} style={style.inputField}
                                           blurOnSubmit={false}
                                           autoFocus={true} keyboardType={'numeric'}/>
                            </Animated.View>
                        )
                    })
                }

            </Animated.View>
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

