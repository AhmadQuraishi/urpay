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

    initialValues(index) {
        switch (index) {
            case 0:
                return {opacity: 1, translateX: 0, scale: 1};
            case 1:
                return {opacity: 0.8, translateX: 25, scale: 0.9};
            case 2:
                return {opacity: 0.7, translateX: 50, scale: 0.8};
            case 3:
                return {opacity: 0, translateX: 65, scale: 0.75};
        }
    }


    opacity(index) {
        switch (index) {
            case 0:
                return (
                    this._xTranslateAnimation.interpolate({
                        inputRange: [-this._screenWidth, 0, this._screenWidth],
                        outputRange: [0, this.initialValues(index).opacity, this.initialValues(index).opacity]
                    })
                )
            case 1:
                return (
                    this._xTranslateAnimation.interpolate({
                        inputRange: [-this._screenWidth, 0, this._screenWidth],
                        outputRange: [this.initialValues(0).opacity, this.initialValues(index).opacity, this.initialValues(index).opacity]
                    })
                )
            case 2:
                return (
                    this._xTranslateAnimation.interpolate({
                        inputRange: [-this._screenWidth, 0, this._screenWidth],
                        outputRange: [this.initialValues(1).opacity, this.initialValues(index).opacity, this.initialValues(index).opacity]
                    })
                )
            case 3:
                return (
                    this._xTranslateAnimation.interpolate({
                        inputRange: [-this._screenWidth, 0, this._screenWidth],
                        outputRange: [this.initialValues(2).opacity, this.initialValues(index).opacity, this.initialValues(index).opacity]
                    })
                )
        }
    }

    transformTransition(index) {
        switch (index) {
            case 0:
                return ([
                    {
                        translateX: this._xTranslateAnimation.interpolate({
                            inputRange: [-this._screenWidth, 0, this._screenWidth],
                            outputRange: [-this._screenWidth, this.initialValues(index).translateX, this.initialValues(index).translateX]
                        })
                    },
                    {
                        scale: this._xTranslateAnimation.interpolate({
                            inputRange: [-this._screenWidth, 0, this._screenWidth],
                            outputRange: [1, this.initialValues(index).scale, this.initialValues(index).scale]
                        })
                    }
                ])
            case 1:
                return ([
                    {
                        translateX: this._xTranslateAnimation.interpolate({
                            inputRange: [-this._screenWidth, 0, this._screenWidth],
                            outputRange: [this.initialValues(0).translateX, this.initialValues(index).translateX, this.initialValues(index).translateX]
                        })
                    },
                    {
                        scale: this._xTranslateAnimation.interpolate({
                            inputRange: [-this._screenWidth, 0, this._screenWidth],
                            outputRange: [this.initialValues(0).scale, this.initialValues(index).scale, this.initialValues(index).scale]
                        })
                    }
                ])
            case 2:
                return ([
                    {
                        translateX: this._xTranslateAnimation.interpolate({
                            inputRange: [-this._screenWidth, 0, this._screenWidth],
                            outputRange: [this.initialValues(1).translateX, this.initialValues(index).translateX, this.initialValues(index).translateX]
                        })
                    },
                    {
                        scale: this._xTranslateAnimation.interpolate({
                            inputRange: [-this._screenWidth, 0, this._screenWidth],
                            outputRange: [this.initialValues(1).scale, this.initialValues(index).scale, this.initialValues(index).scale]
                        })
                    }
                ])
            case 3:
                return ([
                    {
                        translateX: this._xTranslateAnimation.interpolate({
                            inputRange: [-this._screenWidth, 0, this._screenWidth],
                            outputRange: [this.initialValues(2).translateX, this.initialValues(index).translateX, this.initialValues(index).translateX]
                        })
                    },
                    {
                        scale: this._xTranslateAnimation.interpolate({
                            inputRange: [-this._screenWidth, 0, this._screenWidth],
                            outputRange: [this.initialValues(2).scale, this.initialValues(index).scale, this.initialValues(index).scale]
                        })
                    }
                ])

        }
    }


    render() {
        return (
            <View style={[{padding: 25, alignItems: 'center'}, this.props.style]}>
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
