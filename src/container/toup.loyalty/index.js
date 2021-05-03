// @flow
import * as React from 'react';
import {Animated, Easing, FlatList, ScrollView, View} from 'react-native';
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
    const {t} = useTranslation();
    const [pageName, setPgName] = React.useState(null);
    const [enteredAmt, setEnteredAmt] = React.useState(0);
    const [validationResult, setValidationResult] = React.useState(null);
    const [initiateResult, setInitiateResult] = React.useState(null);
    const [screenSize, setScreenSize] = React.useState({width: 0, height: 0});
    const animationRef = React.useRef(new Animated.Value(0)).current;

    React.useEffect(() => {
        switch (pageName) {
            case 'confirm':
                Animated.timing(animationRef, {
                    toValue: 1,
                    duration: 250,
                    easing: Easing.back(),
                    useNativeDriver: true,
                }).start();
                break;
            case 'otp':
                Animated.timing(animationRef, {
                    toValue: 2,
                    duration: 250,
                    easing: Easing.back(),
                    useNativeDriver: true,
                }).start();
                break;
            case 'result':
                Animated.timing(animationRef, {
                    toValue: 3,
                    duration: 250,
                    easing: Easing.back(),
                    useNativeDriver: true,
                }).start();
                break;
            default:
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

    const renderItem = ({item, index}) => (
        <View style={style.singleCardView} key={index}>
            <Amount_Card topContent={item.amount} bottomContent={item.currency}
                         onPress={() => setEnteredAmt(item.amount)}/>
        </View>
    );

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
            <Animated.View onLayout={onLayout}
                           style={{
                               flexDirection: 'row',
                               transform: [{
                                   translateX: animationRef.interpolate({
                                       inputRange: [0, 1, 2, 3],
                                       outputRange: [0, -screenSize.width, -screenSize.width * 2, -screenSize.width * 3],
                                   }),
                               }],
                           }}>
                <View style={{width: screenSize.width}}>
                    <ScrollView style={{width: screenSize.width}}
                                contentContainerStyle={{padding: AppStyles.page_padding, width: screenSize.width}}>
                        <Text size={5} weight={'light'} style={style.topText}>
                            {t('topUp.messages.6')}
                        </Text>
                        <FlatList
                            data={amounts}
                            horizontal={false}
                            numColumns={3}
                            renderItem={renderItem}
                            keyExtractor={(item) => item.amount}
                        />
                    </ScrollView>
                </View>

                <View style={{width: screenSize.width}}>
                    {
                        pageName === 'confirm' &&
                        <Topup_Loyalty_Confirm onValidateFinish={onValidation} onInitiate={onInitiate}
                                               setPageName={setPageName}/>
                    }
                </View>
                <View style={{width: screenSize.width}}>
                    {pageName === 'otp' && <Topup_OTP height={screenSize.height} setPageName={setPageName}/>}
                </View>
                <View style={{width: screenSize.width}}>
                    {pageName === 'result' && <_Result setPageName={setPageName}/>}
                </View>
            </Animated.View>
        </TopupLoyalityContext.Provider>
    );

};


export default Topup_LoyeltyCards;
