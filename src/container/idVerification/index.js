// @flow
import * as React from 'react';
import {View, Animated} from 'react-native';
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
    animationValue = new Animated.Value(0);

    constructor(props) {
        super(props);
        this.state = {
            activeCardIndex: 0,
        }
    }

    getAnimationStyle(itemIndex: number) {
        if (itemIndex === this.state.activeCardIndex) {
            return this.animationValue.interpolate({
                inputRange: [0, 1],
                outputRange: [0, 1],
            });
        } else {
            return this.animationValue.interpolate({
                inputRange: [0, 1],
                outputRange: [1, 0.9],
            });
        }
    }

    onCardPress(cardIndex: number) {
        this.setState({activeCardIndex: cardIndex});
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
                                style={{marginTop: -50, marginBottom: 20}}
                                subTitle={{text: 'Option 1', color: '#000'}}
                                header={{text: 'Al Rajhi Customer Verification'}}
                                subHeader={{text: 'Verify your account by Al Rajhi to get full'}}
                                primaryAction={{
                                    label: 'Verify Now', action: () => {
                                    }
                                }}
                                secondaryAction={{
                                    label: 'No', action: () => {
                                    }
                                }}
                                bgColor={['#1b51cd', '#3db3f4']}/>
                    <OptionCard style={{transform: [{scale: this.getAnimationStyle(1)}]}}
                                onPress={this.onCardPress.bind(this, 0)}
                                subTitle={{text: 'Option 1', color: '#000'}}
                                header={{text: 'Al Rajhi Customer Verification'}}
                                subHeader={{text: 'Verify your account by Al Rajhi to get full'}}
                                primaryAction={{
                                    label: 'Verify Now', action: () => {
                                    }
                                }}
                                secondaryAction={{
                                    label: 'No', action: () => {
                                    }
                                }}
                                bgColor={['#1b51cd', '#3db3f4']}/>
                </PageContainer>

            </View>
        );
    };
};