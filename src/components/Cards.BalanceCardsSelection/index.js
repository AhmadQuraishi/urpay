// @flow

import * as React from 'react';
import {View, Animated, Dimensions} from 'react-native';
import {PanGestureHandler, State} from 'react-native-gesture-handler';
import {Cards_CreditCard} from '../Cards.CreditCard';
import {Util} from '../../util';
import type {BalanceCardType} from '../Cards.BalanceCards';
import {Cards_BalanceCards} from '../Cards.BalanceCards';

type Props = {
    cardsList: BalanceCardType[],
    setSelectedCardId: (id: string)=>void,
    style?: *
};
type States = {};

export class Cards_BalanceCardsSelection extends React.Component<Props, States> {
    static defaultProps = {
        type: Util.Constants.CREDIT_CARD_TYPES.VISA,
    };


    _xTranslateAnimation = new Animated.Value(0);
    _screenWidth = Dimensions.get('window').width;
    _initialValues = this.props.cardsList.map((x, index) => ({
        opacity: index === 0 ? 1 : index === 1 ? 0.8 : index === 2 ? 0.7 : 0,
        translateX: index === 0 ? 0 : index === 1 ? 25 : index === 2 ? 50 : 75,
        scale: index === 0 ? 1 : index === 1 ? 0.9 : index === 2 ? 0.8 : 0.7,

    }));

    constructor(props) {
        super(props);
        this._initialValues = this.props.cardsList.map((x, index) => ({
            opacity: index === 0 ? 1 : index === 1 ? 0.8 : index === 2 ? 0.7 : 0,
            translateX: index === 0 ? 0 : index === 1 ? 25 : index === 2 ? 50 : 75,
            scale: index === 0 ? 1 : index === 1 ? 0.9 : index === 2 ? 0.8 : 0.7,

        }));
        this.state = {
            cardsList: this.props.cardsList,
        };
    }

    onMove() {
        return (
            Animated.event([
                {
                    nativeEvent: {
                        translationX: this._xTranslateAnimation,
                    },
                },
            ], {useNativeDriver: false})
        );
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
                    if (typeof this.props.setSelectedCardId === 'function') {
                        this.props.setSelectedCardId(cards[0].id);
                    }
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
                outputRange: [this._initialValues[Math.abs(index - 1)].opacity, this._initialValues[index].opacity, this._initialValues[index].opacity],
            })
        );
    }

    transformTransition(index: number): * {
        return ([
            {
                translateX: this._xTranslateAnimation.interpolate({
                    inputRange: [-this._screenWidth, 0, this._screenWidth],
                    outputRange: [index === 0 ? -this._screenWidth : this._initialValues[Math.abs(index - 1)].translateX, this._initialValues[index].translateX, this._initialValues[index].translateX],
                }),
            },
            {
                scale: this._xTranslateAnimation.interpolate({
                    inputRange: [-this._screenWidth, 0, this._screenWidth],
                    outputRange: [this._initialValues[Math.abs(index - 1)].scale, this._initialValues[index].scale, this._initialValues[index].scale],
                }),
            },
        ]);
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
                                    transform: this.transformTransition(index),
                                }}>
                                    <Cards_BalanceCards amt={card.amt} currency={card.currency} label={card.label}
                                                        action={card.action} solidBackGround={true}
                                                        actionText={card.actionText}/>
                                </Animated.View>
                            </PanGestureHandler>
                        );
                    })
                }

            </View>
        );
    };
};
