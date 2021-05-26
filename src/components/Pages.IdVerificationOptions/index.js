// @flow
import * as React from 'react';
import {View, Animated, Easing} from 'react-native';
import style from './style';
import {AppHeader} from '../AppHeader';
import Text from '../../components/Text';
import {Cards_OptionCard} from '../Cards.OptionCard';
import PageContainer from '../../components/PageContainer';
import {AppStyles} from '../../App.style';
import type {OptionCardProps} from '../Cards.OptionCard';

type Props = {
    close: ()=>void,
    //if the user selects 'in-order' then the statt of selected cards will be managed from the parent
    changeOptionMode: 'in-order' | 'any',
    pageHeaderText: string,
    activeOption: null | number,// this is the selected index
    options: Array<OptionCardProps>
};
type State = {
    activeCardIndex: number,
};

export class Pages_IDVerification extends React.Component<Props, State> {
    static defaultProps: * = {
        changeOptionMode: 'in-order',
    };
    animationValues: Array<*> = new Array(this.props.options.length).fill(null).map((x, index) => (new Animated.Value(0)));

    constructor(props: *) {
        super(props);
        this.state = {
            activeCardIndex: 0,
        };
    }

    componentDidMount(): * {
        //make first cards as active
        this.animationValues[0].setValue(1);
    }

    componentDidUpdate(prevProps: Props, prevState: State, prevContext: *): * {
        if (this.props.activeOption !== prevProps.activeOption && this.props.activeOption !== null) {
            this.onCardPress(this.props.activeOption, true);
        }
    }


    //get animation style
    getAnimationStyle(itemIndex: number): * {
        return ({
            transform: [{
                scale: this.animationValues[itemIndex].interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.9, 1],
                }),
            }],
            opacity: this.animationValues[itemIndex].interpolate({
                inputRange: [0, 1],
                outputRange: [0.3, 1],
            }),
        });
    }

    /**
     * set active cards and change do the animation.
     * if we passed forceChange we will pass the check of 'in-order'
     * @param cardIndex
     */
    onCardPress(cardIndex: number, forceChange: boolean) {
        //if same cards do not do anything.
        if (this.state.activeCardIndex === cardIndex) {
            return;
        }

        //if the user selects change the cards in order then clicking on any of the cards won't do anything.
        if (this.props.changeOptionMode === 'in-order' && forceChange !== true) {
            return;
        }

        const animationList = [];
        for (let x = 0; x < this.props.options.length; x++) {
            animationList.push(Animated.timing(this.animationValues[x], {
                    toValue: cardIndex === x ? 1 : 0,
                    duration: 300,
                    useNativeDriver: true,
                }),
            );
        }
        Animated.parallel(animationList).start(() => {
            this.setState({activeCardIndex: cardIndex});
        });
    }

    render() {
        return (
            <PageContainer withPadding={false}>
                <AppHeader headerText={'ID Verifications'} leftIcon={typeof this.props.close === 'function' ? {
                    icon: 'Back',
                    action: this.props.close,
                } : undefined}/>
                <View style={style.subHeaderContainer}>
                    <Text size={5} style={style.subHeaderText} numberOfLines={2}
                          adjustsFontSizeToFit={false}>{this.props.pageHeaderText}</Text>
                </View>
                <PageContainer withScroll={true}>
                    {
                        this.props.options.map((option: OptionCardProps, index) => {
                            return (
                                <Cards_OptionCard key={index} onPress={this.onCardPress.bind(this, index)}
                                                  icon={{}}
                                                  style={{
                                                      marginTop: index === 0 ? 20 : 0,
                                                      marginBottom: 10,
                                                      ...this.getAnimationStyle(index),
                                                  }}
                                                  subTitle={{text: option.subTitle.text, color: '#fff'}}
                                                  header={{text: option.header.text, color: '#fff'}}
                                                  subHeader={{
                                                      text: option.subHeader.text,
                                                      color: '#fff',
                                                  }}
                                                  primaryAction={{
                                                      label: option.primaryAction.label,
                                                      action: option.primaryAction.action,
                                                      type: 'secondary',
                                                      isDisabled: this.state.activeCardIndex !== index,
                                                  }}
                                                  secondaryAction={{
                                                      label: option.secondaryAction.label,
                                                      action: option.secondaryAction.action,
                                                      isDisabled: this.state.activeCardIndex !== index,
                                                  }}
                                                  bgColor={AppStyles.gradiant_color_1}
                                                  benefitType={option.benefitType}
                                />
                            );
                        })
                    }
                </PageContainer>

            </PageContainer>
        );
    };
};
