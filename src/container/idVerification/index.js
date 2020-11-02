// @flow
import * as React from 'react';
import {View, Animated, Easing} from 'react-native';
import style from './style';
import {AppHeader} from "../../components/AppHeader";
import Text from "../../components/Text";
import {OptionCard} from "../../components/Card/OptionCard";
import PageContainer from "../../components/PageContainer";

type Props = {
    close: ()=>void,
    pageHeaderText: string,
};
type State = {};

export class IDVerification extends React.Component<Props, State> {
    animationValues = new Array(3).fill(0).map((x, index) => (new Animated.Value(index)));

    constructor(props) {
        super(props);
        this.state = {
            activeCardIndex: 0,
        }
    }

    getAnimationStyle(itemIndex: number) {
        for (let x = 0; x < 3; x++) {
            if (itemIndex === this.state.activeCardIndex) {
                return ({
                    transform: [{
                        scale: this.animationValue.interpolate({
                            inputRange: [0, 1],
                            outputRange: [0.9, 1],
                        })
                    }]
                })
            } else {
                return ({
                    transform: [{
                        scale: this.animationValue.interpolate({
                            inputRange: [0, 1],
                            outputRange: [1, 0.9],
                        })
                    }]
                })
            }
        }

    }

    /**
     * set active card and change do the animation.
     * @param cardIndex
     */
    onCardPress(cardIndex: number) {
        if (this.state.activeCardIndex === cardIndex) return;

        this.setState({activeCardIndex: cardIndex});
        this.animationValue.setValue(0);
        Animated.timing(this.animationValue, {
            toValue: 1,
            duration: 300,
            useNativeDriver: true
        }).start();
    }

    render() {
        return (
            <View style={{flex: 1, backgroundColor: 'red'}}>
                <AppHeader headerText={'ID Verifications'} leftIcon={{icon: 'back', action: this.props.close}}/>
                <View style={style.subHeaderContainer}>
                    <Text style={style.subHeaderText} numberOfLines={1}
                          adjustsFontSizeToFit={true}>{this.props.pageHeaderText}</Text>
                </View>
                <PageContainer>
                    <OptionCard onPress={this.onCardPress.bind(this, 0)}
                                icon={{}}
                                style={{
                                    zIndex: this.state.activeCardIndex === 0 ? 10 : 1,
                                    marginTop: -50,
                                    marginBottom: 0,
                                    ...this.getAnimationStyle(0)
                                }}
                                subTitle={{text: 'Option 1', color: '#fff'}}
                                header={{text: 'Al Rajhi Customer Verification', color: '#fff'}}
                                subHeader={{text: 'Verify your account by Al Rajhi to get full', color: '#fff'}}
                                primaryAction={{
                                    label: 'Verify Now', action: () => {
                                    }
                                }}
                                secondaryAction={{
                                    label: 'No', action: () => {
                                    }
                                }}
                                bgColor={['#1b51cd', '#1b51cd', '#3db3f4']}/>
                    <OptionCard
                        style={{
                            zIndex: this.state.activeCardIndex === 0 ? 1 : 10,
                            ...this.getAnimationStyle(1)
                        }}
                        onPress={this.onCardPress.bind(this, 1)}
                        subTitle={{text: 'Option 2', color: '#000'}}
                        header={{text: 'Al Rajhi Customer Verification', color: '#1b51cd'}}
                        subHeader={{text: 'Verify your account by Al Rajhi to get full'}}
                        primaryAction={{
                            label: 'Verify Now', action: () => {
                            }
                        }}
                        secondaryAction={{
                            label: 'No', action: () => {
                            }
                        }}
                        bgColor={['#E6EBF1', '#E6EBF1']}/>
                    <OptionCard
                        style={{
                            zIndex: this.state.activeCardIndex === 2 ? 1 : 10,
                            ...this.getAnimationStyle(2)
                        }}
                        onPress={this.onCardPress.bind(this, 2)}
                        subTitle={{text: 'Option 3', color: '#000'}}
                        header={{text: 'Al Rajhi Customer Verification', color: '#1b51cd'}}
                        subHeader={{text: 'Verify your account by Al Rajhi to get full'}}
                        primaryAction={{
                            label: 'Verify Now', action: () => {
                            }
                        }}
                        secondaryAction={{
                            label: 'No', action: () => {
                            }
                        }}
                        bgColor={['#E6EBF1', '#E6EBF1']}/>
                </PageContainer>

            </View>
        );
    };
};