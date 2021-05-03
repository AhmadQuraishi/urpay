// @flow
import * as React from 'react';
import {Animated, View, Easing} from 'react-native';
import style from './sectionsContainer.style';
import {TopupOptions_CardHeader} from './cardHeader';
import {TopupOptions_AmountSection} from './amtSection';
import {TopupOptions_Types, topupOptionsList} from './types';
import type {TopupOptionsContextType} from './index.type';
import {TopupOptionsContext} from './index';
import {Util} from '../../util';
import {MyIBANDetails} from '../../components/MyIBANDetails';
import {Topup_ApplePay} from '../topup.applePay';
import {Topup_Cards} from '../topup.cards';
import Topup_LoyeltyCards from '../toup.loyalty';

type Props = {};
export const ToupOptions_SectionsContainer = (props: Props): * => {
    const TopupOptionsContextState: TopupOptionsContextType = React.useContext<TopupOptionsContextType>(TopupOptionsContext);
    const animation1Ref = React.useRef(new Animated.Value(0)).current;
    const animation2Ref = React.useRef(new Animated.Value(0)).current;
    const [showContent, setShowContent] = React.useState(false);
    const firstLoad = React.useRef(true);
    const padding = React.useRef(10).current;

    React.useEffect(() => {
        switch (TopupOptionsContextState.topupOptions.selectedTopupOption) {
            case topupOptionsList.BANK_TRANSFER:
            case topupOptionsList.CARDS:
            case topupOptionsList.LOYALTY:
                Animated.timing(animation1Ref, {
                    toValue: 1,
                    duration: 250,
                    easing: Easing.elastic(1),
                    useNativeDriver: true,
                }).start(() => {
                    Util.Functions.LayoutAnimation('spring');
                    setShowContent(true);
                });
                break;
            case topupOptionsList.APPLE_PAY:
                Animated.timing(animation1Ref, {
                    toValue: 1,
                    duration: 250,
                    easing: Easing.elastic(1),
                    useNativeDriver: true,
                }).start(() => {
                    Util.Functions.LayoutAnimation('spring');
                    setShowContent(true);
                });
        }
    }, [TopupOptionsContextState.topupOptions.selectedTopupOption]);

    const onClose = () => {
        Util.Functions.LayoutAnimation('spring');
        setShowContent(false);
        Animated.parallel(
            [
                Animated.timing(animation1Ref, {
                    toValue: 0,
                    duration: 250,
                    easing: Easing.elastic(1),
                    useNativeDriver: true,
                }),
                // Animated.timing(animation1Ref, {
                //     toValue: 0,
                //     duration: 250,
                //     easing: Easing.elastic(1),
                //     useNativeDriver: true,
                // }),
            ],
        ).start(() => {
            TopupOptionsContextState.amt.current = 0;
            TopupOptionsContextState.topupOptions.setSelectedTopupOption(null);
        });

    };

    return (
        <View>
            <TopupOptions_CardHeader/>
            <Animated.View style={[style.animationContainer, {
                transform: [{
                    translateX: animation1Ref.interpolate({
                        inputRange: [0, 1],
                        outputRange: [0, -Util.Functions.GetDeviceDimensions().width],
                    }),
                }],
            }]}>
                <View style={[style.mainContainer, {paddingHorizontal: TopupOptionsContextState.paddingHorizontal}]}>
                    {
                        showContent === false &&
                        <>
                            <TopupOptions_AmountSection/>
                            <TopupOptions_Types/>
                        </>
                    }
                </View>
                <View style={[style.mainContainer, {paddingHorizontal: TopupOptionsContextState.paddingHorizontal}]}>
                    {
                        TopupOptionsContextState.topupOptions.selectedTopupOption === topupOptionsList.BANK_TRANSFER &&
                        <MyIBANDetails onClose={onClose}/>
                    }
                    {
                        TopupOptionsContextState.topupOptions.selectedTopupOption === topupOptionsList.APPLE_PAY &&
                        <Topup_ApplePay onClose={onClose}/>
                    }
                    {
                        TopupOptionsContextState.topupOptions.selectedTopupOption === topupOptionsList.CARDS &&
                        <Topup_Cards onClose={onClose}/>
                    }
                    {
                        TopupOptionsContextState.topupOptions.selectedTopupOption === topupOptionsList.LOYALTY &&
                        <Topup_LoyeltyCards onClose={onClose}/>
                    }
                </View>
            </Animated.View>
        </View>
    );
};
