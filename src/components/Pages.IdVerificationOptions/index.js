// @flow
import * as React from 'react';
import {View, Animated, Easing} from 'react-native';
import style from './style';
import {AppHeader} from "../AppHeader";
import Text from "../../components/Text";
import {OptionCard} from "../Card/OptionCard";
import PageContainer from "../../components/PageContainer";
import {AppStyles} from "../../App.style";
import type {OptionCardProps} from "../Card/OptionCard";

type Props = {
    close: ()=>void,
    pageHeaderText: string,
    activeOption: null | number,
    options: Array<OptionCardProps>
};
type State = {
    activeCardIndex: number,
};

export class Pages_IDVerification extends React.Component<Props, State> {
    animationValues: Array<*> = new Array(this.props.options.length).fill(null).map((x, index) => (new Animated.Value(0)));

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

    componentDidUpdate(prevProps: Props, prevState: State, prevContext: *): * {
        if (this.props.activeOption !== prevProps.activeOption && this.props.activeOption !== null) {
            this.setState({activeCardIndex: this.props.activeOption});

        }
    }

    shouldComponentUpdate(nextProps: Props, nextState: State, nextContext: *): boolean {
        if (this.props.activeOption !== nextProps.activeOption && nextProps.activeOption === null) {
            return false;
        }
        return true
    }

    //get animation style
    getAnimationStyle(itemIndex: number): * {
        return ({
            transform: [{
                scale: this.animationValues[itemIndex].interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.9, 1],
                })
            }],
            opacity: this.animationValues[itemIndex].interpolate({
                inputRange: [0, 1],
                outputRange: [0.3, 1]
            })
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
        for (let x = 0; x < this.props.options.length; x++) {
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
                    {
                        this.props.options.map((option: OptionCardProps, index) => {
                            return (
                                <OptionCard onPress={this.onCardPress.bind(this, index)}
                                            icon={{}}
                                            style={{
                                                marginTop: index === 0 ? 20 : 0,
                                                marginBottom: 10,
                                                ...this.getAnimationStyle(index)
                                            }}
                                            subTitle={{text: option.subTitle.text, color: '#fff'}}
                                            header={{text: option.header.text, color: '#fff'}}
                                            subHeader={{
                                                text: option.subHeader.text,
                                                color: '#fff'
                                            }}
                                            primaryAction={{
                                                label: option.primaryAction.label,
                                                action: option.primaryAction.action,
                                                type: 'tertiary'
                                            }}
                                            secondaryAction={ {
                                                label: option.secondaryAction.label,
                                                action: option.secondaryAction.action
                                            }}
                                            bgColor={AppStyles.gradient_color_1}/>
                            )
                        })
                    }
                </PageContainer>

            </View>
        );
    };
};
