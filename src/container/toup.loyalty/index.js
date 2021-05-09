// @flow
import * as React from 'react';
import {Animated, Easing, FlatList, ScrollView, View, DeviceEventEmitter} from 'react-native';
import {Util} from '../../util';
import {Topup_Loyalty_Confirm} from './confirm';
import Amount_Card from '../../components/Cards.AmountCard';
import Text from '../../components/Text';
import style from './style';
import {useTranslation} from 'react-i18next';
import {AppStyles} from '../../App.style';
import Card from '../../components/Card';
import {Topup_OTP} from './otp';
import {_Result} from './result';
import type {OnValidationFinishedType} from './confirm';
import type {OnInitiateFinishedType} from './index.type';
import type {TopupOptionsContextType} from '../topup.options/index.type';
import {TopupOptionsContext} from '../topup.options';
import {Options} from './options';

type Props = {
    navigation: *,
    route: {
        params: {
            topUpOptionId: string
        }
    }
};

export const TopupLoyalityContext: * = React.createContext({});
const Topup_LoyeltyCards = (props: Props): * => {
    const topupOptionsContextState: TopupOptionsContextType = React.useContext(TopupOptionsContext);
    const {t} = useTranslation();
    const [pageName, setPgName] = React.useState(null);
    const [enteredAmt, setEnteredAmt] = React.useState(0);
    const [validationResult, setValidationResult] = React.useState(null);
    const [initiateResult, setInitiateResult] = React.useState(null);
    const [screenSize, setScreenSize] = React.useState({width: 0, height: 0});
    const animationRef = React.useRef(new Animated.Value(0)).current;
    const backPage = React.useRef('');
    React.useEffect(() => {
        const eventListener = DeviceEventEmitter.addListener('closeTopUp', props.onClose);
        return (() => {
            eventListener.remove();
        });
    }, []);


    React.useEffect(() => {
        switch (pageName) {
            case 'confirm':
                topupOptionsContextState.setLeftButton('back');
                Animated.timing(animationRef, {
                    toValue: 1,
                    duration: 250,
                    easing: Easing.back(),
                    useNativeDriver: true,
                }).start();
                break;
            case 'otp':
                topupOptionsContextState.setLeftButton('back');
                Animated.timing(animationRef, {
                    toValue: 2,
                    duration: 250,
                    easing: Easing.back(),
                    useNativeDriver: true,
                }).start();
                break;
            case 'result':
                topupOptionsContextState.setLeftButton('close');
                Animated.timing(animationRef, {
                    toValue: 3,
                    duration: 250,
                    easing: Easing.back(),
                    useNativeDriver: true,
                }).start();
                break;
            default:
                topupOptionsContextState.setLeftButton('close');
                Animated.timing(animationRef, {
                    toValue: 0,
                    duration: 250,
                    useNativeDriver: true,
                }).start();
        }
    }, [pageName]);

    React.useEffect(() => {
        //update page number when the amount selected
        if (enteredAmt) {
            setPageName('confirm');
        }
    }, [enteredAmt]);

    const onCancel = () => {
        switch (pageName) {
            case 'confirm':
                setPageName(null);
                break;
            case 'otp':
                setPageName('confirm');
                break;
            default:
                setPageName(null);

                break;
        }


    };


    const onLayout = ({nativeEvent}) => {
        setScreenSize({width: nativeEvent.layout.width, height: nativeEvent.layout.height});
    };

    const onInitiate = (initiate: OnInitiateFinishedType) => {
        setInitiateResult(initiate);
    };

    const setPageName = (pageName: string) => {
        setPgName(pageName);
    };

    const onValidation = (data: OnValidationFinishedType) => {
        setValidationResult(data);
    };


    const amounts = [
        {amount: '50', currency: 'SAR'},
        {amount: '150', currency: 'SAR'},
        {amount: '500', currency: 'SAR'},
    ];


    return (
        <TopupLoyalityContext.Provider
            value={{
                selectedAmt: enteredAmt,
                pageName: pageName,
                validationResult: validationResult,
                initiateResult: initiateResult,
            }}>
            <View onLayout={onLayout} style={{overflow: 'hidden'}}>
                <View style={{width: screenSize.width, overflow: 'hidden'}}>
                    <Animated.View
                        style={{
                            width: screenSize.width * 4,
                            flexDirection: 'row',
                            transform: [{
                                translateX: animationRef.interpolate({
                                    inputRange: [0, 1, 2, 3],
                                    outputRange: [0, -screenSize.width, -screenSize.width * 2, -screenSize.width * 3],
                                }),
                            }],
                        }}>

                        <Options amounts={amounts} screenSize={screenSize} onCancel={onCancel}
                                 setEnteredAmt={setEnteredAmt}/>

                        <View style={{width: screenSize.width, overflow: 'hidden'}}>
                            {
                                pageName === 'confirm' &&
                                <Topup_Loyalty_Confirm onValidateFinish={onValidation} onInitiate={onInitiate}
                                                       setPageName={setPageName} onCancel={onCancel}/>
                            }
                        </View>
                        <View style={{width: screenSize.width}}>
                            {pageName === 'otp' &&
                            <Topup_OTP height={screenSize.height} setPageName={setPageName} onCancel={onCancel}/>}
                        </View>
                        <View style={{width: screenSize.width}}>
                            {pageName === 'result' && <_Result setPageName={setPageName} onCancel={onCancel}/>}
                        </View>
                    </Animated.View>
                </View>
            </View>
        </TopupLoyalityContext.Provider>
    );

};


export default Topup_LoyeltyCards;
