// @flow
import * as React from 'react';
import {View, Animated, Easing} from 'react-native';
import style from './style';
import {AppHeader} from "../../components/AppHeader";
import Text from "../../components/Text";
import {OptionCard} from "../../components/Card/OptionCard";
import PageContainer from "../../components/PageContainer";
import {AppStyles} from "../../App.style";
import type {OptionCardProps} from "../../components/Card/OptionCard";

type Props = {
    close: ()=>void,
    pageHeaderText: string,
    options: Array<OptionCardProps>
};
type State = {
    activeCardIndex: number,
};

export class IDVerification extends React.Component<Props, State> {
    animationValues: Array<*> = new Array(3).fill(null).map((x, index) => (new Animated.Value(0)));

    constructor(props: *) {
        super(props);
        this.state = {
            activeCardIndex: 0,
        }
    }

    componentDidMount(): * {
        //make first card as active
        this.animationValues[0].setValue(1);
    }

    //get animation style
    getAnimationStyle(itemIndex: number): * {
        return ({
            transform: [{
                scale: this.animationValues[itemIndex].interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.9, 1],
                })
            }]
        })
    }

    /**
     * set active card and change do the animation.
     * @param cardIndex
     */
    onCardPress(cardIndex: number) {
        //if same card do not do anything.
        if (this.state.activeCardIndex === cardIndex) return;

        const animationList = [];
        for (let x = 0; x < 3; x++) {
            if (cardIndex === x) {
                animationList.push(Animated.timing(this.animationValues[x], {
                        toValue: 1,
                        duration: 300,
                        useNativeDriver: true
                    })
                )
            } else {
                animationList.push(Animated.timing(this.animationValues[x], {
                        toValue: 0,
                        duration: 300,
                        useNativeDriver: true
                    })
                )
            }
        }
        Animated.parallel(animationList).start(() => {
            this.setState({activeCardIndex: cardIndex});
        });
    }

    render() {
        return (
            <View style={{flex: 1}}>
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
                                bgColor={AppStyles.gradient_color_1}/>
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
                        bgColor={[AppStyles.card_bg_color_2, AppStyles.card_bg_color_2]}/>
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
                        bgColor={[AppStyles.card_bg_color_2, AppStyles.card_bg_color_2]}/>
                </PageContainer>

            </View>
        );
    };
};
