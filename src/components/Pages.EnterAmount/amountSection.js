// @flow
import * as React from 'react';
import {Animated, Platform, TextInput, TouchableWithoutFeedback, View} from 'react-native';
import {style} from './style';
import Text from '../Text';
import {Amount} from '../Amount';
import {Util} from '../../util';
import {ProgressBar} from '../ProgressBar';
import {useTranslation} from 'react-i18next';
import {AppStyles} from '../../App.style';

type Props = {
    txnType: string,
    decimalFormatted: boolean,
    amountToSendRef: any,
    amountToSend2Ref: any,
    showAccountInfo?: boolean,
    maxLimit: number,
    consumedLimit: number,
    shakeAnimation: any,
    amount2Currency: string,
    exchangeRate: number,
};
export const EnterAmount_AmountSection = (props: Props) => {
        const {t} = useTranslation();
        const [focusedInput, setFocusedInput] = React.useState(0);
        const [amount, setAmount] = React.useState('0.00');
        const [amount2, setAmount2] = React.useState('0.00');
        const [inputFieldVal, setInputFieldVal] = React.useState();
        const [inputFieldVal2, setInputFieldVal2] = React.useState();
        const textRef1 = React.useRef();
        const textRef2 = React.useRef();

        const changingAmount = (amtIndex: 1 | 2, value) => {
            const numberReg = new RegExp('^\\d*\\.?\\d*$');
            const valid = numberReg.test(value);

            if (valid === false && value !== '') {
                props.amountToSend2Ref.current = '0';
                props.amountToSendRef.current = '0';
                return;
            }

            if (value === '') {
                props.amountToSend2Ref.current = '0';
                props.amountToSendRef.current = '0';

                setInputFieldVal2('');
                setInputFieldVal('');

                setAmount2('0.00');
                setAmount('0.00');
                return;
            }

            if (props.decimalFormatted === false) {
                if (amtIndex === 2) {
                    if (calculateLimitProgress(value).reachMax === false) {
                        props.amountToSend2Ref.current = value;
                        setInputFieldVal2(value);
                        setAmount2(Util.Functions.MoneyFormat(value));
                        doExchangeRate(2, value);
                    } else {
                        Util.Functions.ShakeAnimation(props.shakeAnimation);
                    }
                } else {
                    if (calculateLimitProgress(value).reachMax === false) {
                        props.amountToSendRef.current = value;
                        setInputFieldVal(value);
                        setAmount(Util.Functions.MoneyFormat(value));

                        doExchangeRate(1, value);
                    } else {
                        Util.Functions.ShakeAnimation(props.shakeAnimation);
                    }
                }

                return;
            }


            const amt = splitAmount(value);

            if (amtIndex === 2) {
                props.amountToSend2Ref.current = value;
                if (calculateLimitProgress(amt).reachMax === false) {
                    setInputFieldVal2(value);
                    setAmount2(amt);
                } else {
                    Util.Functions.ShakeAnimation(props.shakeAnimation);
                }

                if (props.txnType === Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM) {
                    const calculation = value * 2;
                    props.amountToSendRef.current = calculation;
                    setInputFieldVal(calculation);
                    setAmount(splitAmount(calculation));
                }
            } else {
                props.amountToSendRef.current = value;
                if (calculateLimitProgress(amt).reachMax === false) {
                    setInputFieldVal(value);
                    setAmount(amt);
                } else {
                    Util.Functions.ShakeAnimation(props.shakeAnimation);
                }
            }
        };

        const doExchangeRate = (fieldIndex: 1 | 2, value) => {
            if (props.txnType === Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM) {
                if (fieldIndex === 1) {
                    const calculation = value / props.exchangeRate;
                    props.amountToSend2Ref.current = calculation;
                    setInputFieldVal2(calculation);
                    setAmount2(Util.Functions.MoneyFormat(calculation));
                } else {
                    const calculation = (value * props.exchangeRate).toFixed(2);
                    props.amountToSendRef.current = calculation;
                    setInputFieldVal(calculation);
                    setAmount(Util.Functions.MoneyFormat(calculation));
                }
            }
        };

        const splitAmount = (amount) => {
            let leftValues, rightValues;
            if (amount.length > 4) {
                leftValues = Util.Functions.MoneyFormat(value.slice(0, -2), 0);
                rightValues = value.slice(-2);
            } else {
                const newVal = '0000' + value;
                leftValues = newVal.slice(-4, -2);
                rightValues = newVal.slice(-2);
            }

            return (leftValues + '.' + rightValues);
        };

        /**
         * Calculate progress bar percentage.
         * amt: pass the user entered amount before set the state. will be used in "changingAmount" function
         */
        const calculateLimitProgress = (amt: string) => {
            let enteredAmt;
            if (amt) {
                enteredAmt = amt.replace(',', '');
            } else {
                enteredAmt = amount.replace(',', '');
            }
            enteredAmt = parseFloat(enteredAmt);

            // const balance = reduxState.UserDetails.availableBalance;
            const remaining = parseFloat(props.consumedLimit);
            const max = props.maxLimit;
            const percentage = ((enteredAmt + remaining) / max) * 100;

            return ({
                percentage: percentage > 100 ? 100 : percentage,
                reachMax: percentage > 100,
            });
        };


        /**
         * check if two fields are enabled, this will be based on txn type
         * @returns {boolean}
         */
        const isTwoInputsEnabled = (): boolean => {
            return [Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM].indexOf(props.txnType) > -1;
        };

        /**
         * Get input field top section label
         * @returns {{label1: string, label2: string}|{label1: string}}
         */
        const getInputFieldsLabels = (): { label1: string, label2?: string } => {
            switch (props.txnType) {
                case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM:
                    return ({label1: t('moneyGram.youSend'), label2:t('moneyGram.theyGet')});
                default:
                    return ({label1: t('general.enterAmt')});
            }
        };

        const onFocus = (id: 0 | 1) => {
            setFocusedInput(id);
        };


        return (
            <>
                <TextInput
                    ref={textRef1}
                    style={style.textinput}
                    value={inputFieldVal}
                    autoFocus={true}
                    blurOnSubmit={true}
                    keyboardType={'numeric'}
                    onFocus={onFocus.bind(this, 0)}
                    onChangeText={changingAmount.bind(this, 1)}
                />
                {
                    isTwoInputsEnabled() &&
                    <TextInput
                        ref={textRef2}
                        style={style.textinput}
                        value={inputFieldVal2}
                        autoFocus={true}
                        blurOnSubmit={false}
                        keyboardType={'numeric'}
                        onFocus={onFocus.bind(this, 1)}
                        onChangeText={changingAmount.bind(this, 2)}
                    />
                }

                {
                    isTwoInputsEnabled() === false ?
                        <View style={style.moneySectionContainer}>
                            <View style={style.moneyContainer}>
                                <Text size={6} weight={'regular'} style={{textAlign: 'center'}}>
                                    {getInputFieldsLabels().label1}
                                </Text>
                                <TouchableWithoutFeedback onPress={() => textRef1.current.focus()}>
                                    <Animated.View style={{
                                        flexDirection: 'row', justifyContent: 'center', marginTop: 10, transform: [{
                                            translateX: props.shakeAnimation.interpolate({
                                                inputRange: [0, 0.33, 0.66, 1],
                                                outputRange: [0, -20, 20, 0],
                                            }),
                                        }],
                                    }}>
                                        <Amount amount={amount} currency={'SAR'}
                                                amountStyle={{fontSize: Util.Functions.FontSize(15)}}/>
                                    </Animated.View>
                                </TouchableWithoutFeedback>
                            </View>
                        </View>
                        :
                        <View style={style.moneySectionContainer}>
                            <View style={style.moneyContainer}>
                                <Text size={6} weight={focusedInput === 0 ? 'bold' : 'light'}
                                      style={{textAlign: 'center'}}>
                                    {getInputFieldsLabels().label1}
                                </Text>
                                <TouchableWithoutFeedback onPress={() => textRef1.current.focus()}>
                                    <View style={style.moneyFieldBorder}>
                                        <Animated.View style={{
                                            flexDirection: 'row', justifyContent: 'center', marginTop: 10, transform: [{
                                                translateX: props.shakeAnimation.interpolate({
                                                    inputRange: [0, 0.33, 0.66, 1],
                                                    outputRange: [0, -20, 20, 0],
                                                }),
                                            }],
                                        }}>
                                            <Amount amount={amount} currency={'SAR'}
                                                    amountStyle={{fontSize: Util.Functions.FontSize(15)}}/>
                                        </Animated.View>
                                    </View>
                                </TouchableWithoutFeedback>
                            </View>
                            <View style={style.moneyContainer}>
                                <Text size={6} weight={focusedInput === 1 ? 'bold' : 'light'} style={{textAlign: 'center'}}>
                                    {getInputFieldsLabels().label2}
                                </Text>
                                <TouchableWithoutFeedback onPress={() => textRef2.current.focus()}>
                                    <View style={style.moneyFieldBorder}>
                                        <Animated.View style={{
                                            flexDirection: 'row', justifyContent: 'center', marginTop: 10, transform: [{
                                                translateX: props.shakeAnimation.interpolate({
                                                    inputRange: [0, 0.33, 0.66, 1],
                                                    outputRange: [0, -20, 20, 0],
                                                }),
                                            }],
                                        }}>
                                            <Amount amount={amount2} currency={props.amount2Currency}
                                                    amountStyle={{fontSize: Util.Functions.FontSize(15)}}/>
                                        </Animated.View>
                                    </View>
                                </TouchableWithoutFeedback>
                            </View>
                        </View>
                }
                {
                    props.showAccountInfo &&
                    <ProgressBar startColor={AppStyles.gradiant_color_1[0]} endColor={AppStyles.gradiant_color_1[1]}
                                 percentage={`${calculateLimitProgress().percentage}%`}
                                 style={{borderRadius: 0}}/>
                }
            </>
        );
    }
;

EnterAmount_AmountSection.defaultProps =
    {
        decimalFormatted: false,
    }
;

