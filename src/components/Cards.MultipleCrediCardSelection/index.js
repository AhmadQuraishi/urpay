// @flow

import * as React from 'react';
import {View, Animated, Dimensions} from 'react-native';
import {PanGestureHandler, State} from 'react-native-gesture-handler';
import {Cards_CreditCard} from "../Cards.CreditCard";

type Props = {
    style?: *
};
type States = {};

export class Cards_MultipleCreditCardsSelection extends React.Component<Props, States> {
    _xTranslateAnimation = new Animated.Value(0);
    _screenWidth = Dimensions.get('window').width;
    _initialValues = [
        {opacity: 1, translateX: 0, scale: 1},
        {opacity: 0.8, translateX: 25, scale: 0.9},
        {opacity: 0.7, translateX: 50, scale: 0.8},
        {opacity: 0, translateX: 75, scale: 0.7}
    ]

    constructor(props) {
        super(props);
        this.state = {
            cardsList: [
                {
                    name: 'khaled jabari',
                    cardNum: '223 2334 234 23423 4 23423 4'
                },
                {
                    name: 'Ahemd sldkfj ',
                    cardNum: '223 2334 234 23423 4 23423 4'
                },
                {
                    name: 'Ali Bashiti',
                    cardNum: '223 2334 234 23423 4 23423 4'
                },
                {
                    name: 'Mohamed Arqum',
                    cardNum: '223 2334 234 23423 4 23423 4'
                },

            ],
        }
    }

    onMove() {
        return (
            Animated.event([
                {
                    nativeEvent: {
                        translationX: this._xTranslateAnimation
                    }
                }
            ])
        )
    }

    onStateChange({nativeEvent}) {
        if (nativeEvent.oldState === State.ACTIVE) {
            if (nativeEvent.translationX < -100) {
                Animated.timing(this._xTranslateAnimation, {
                    toValue: -this._screenWidth,
                    duration: 300,
                    useNativeDrive: true,
                }).start(() => {
                    const cards = [...this.state.cardsList];
                    const removedItem = cards.shift();
                    cards.push(removedItem);
                    this.setState({cardsList: cards});
                    this._xTranslateAnimation.setValue(0);
                });
            } else {
                Animated.timing(this._xTranslateAnimation, {
                    toValue: 0,
                    duration: 300,
                    useNativeDrive: true,
                }).start(() => {
                    this._xTranslateAnimation.setValue(0);
                });
            }

        }
    }

    opacity(index: number): * {
        return (
            this._xTranslateAnimation.interpolate({
                inputRange: [-this._screenWidth, 0, this._screenWidth],
                outputRange: [this._initialValues[Math.abs(index - 1)].opacity, this._initialValues[index].opacity, this._initialValues[index].opacity]
            })
        )
    }

    transformTransition(index: number): * {
        return ([
            {
                translateX: this._xTranslateAnimation.interpolate({
                    inputRange: [-this._screenWidth, 0, this._screenWidth],
                    outputRange: [index === 0 ? -this._screenWidth : this._initialValues[Math.abs(index - 1)].translateX, this._initialValues[index].translateX, this._initialValues[index].translateX]
                })
            },
            {
                scale: this._xTranslateAnimation.interpolate({
                    inputRange: [-this._screenWidth, 0, this._screenWidth],
                    outputRange: [this._initialValues[Math.abs(index - 1)].scale, this._initialValues[index].scale, this._initialValues[index].scale]
                })
            }
        ])
    }


    render() {
        return (
            <View style={[{padding: 25, alignItems: 'center', height: 180}, this.props.style]}>
                {
                    this.state.cardsList.slice(0, 4).map((card, index) => {
                        return (
                            <PanGestureHandler key={index} onGestureEvent={this.onMove()}
                                               onHandlerStateChange={this.onStateChange.bind(this)}>
                                <Animated.View style={{
                                    position: 'absolute',
                                    width: '100%',
                                    zIndex: 3 - index,
                                    opacity: this.opacity(index),
                                    transform: this.transformTransition(index)
                                }}>
                                    <Cards_CreditCard type={'VISA'} userName={card.name}
                                                      cardNum={card.cardNum}/>
                                </Animated.View>
                            </PanGestureHandler>
                        )
                    })
                }

            </View>
        );
    };
};
