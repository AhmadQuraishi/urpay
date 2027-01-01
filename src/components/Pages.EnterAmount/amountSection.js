// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {
  Animated,
  TextInput,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import { styles } from './style';
import Text from '../Text';
import { Amount } from '../Amount';
import { Util } from 'urpay/utils';
import { ProgressBar } from '../ProgressBar';
import { useTranslation } from 'react-i18next';
import { useTheme } from 'src/Theme/useTheme';
import { useStyle } from 'src/Theme/useStyle';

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
  const { AppStylesV2 } = useTheme();
  const style = useStyle(styles);
  const { t } = useTranslation();
  const [focusedInput, setFocusedInput] = React.useState(0);
  const [amount, setAmount] = React.useState('0.00');
  const [amount2, setAmount2] = React.useState('0.00');
  const [inputFieldVal, setInputFieldVal] = React.useState();
  const [inputFieldVal2, setInputFieldVal2] = React.useState();
  const textRef1 = React.useRef();
  const textRef2 = React.useRef();

  const changingAmount = (amtIndex: 1 | 2, value) => {
    value = Util.Functions.ConvertDigitsToArabic(value);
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

      if (
        props.txnType ===
        Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM
      ) {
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
    if (
      props.txnType === Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM
    ) {
      if (fieldIndex === 1) {
        const calculation = value * props.exchangeRate;
        props.amountToSend2Ref.current = calculation;
        setInputFieldVal2(calculation);
        setAmount2(Util.Functions.MoneyFormat(calculation));
      } else {
        const calculation = (value / props.exchangeRate).toFixed(2);
        props.amountToSendRef.current = calculation;
        setInputFieldVal(calculation);
        setAmount(Util.Functions.MoneyFormat(calculation));
      }
    }
  };

  const splitAmount = (spliceAmount) => {
    let leftValues, rightValues;
    if (spliceAmount.length > 4) {
      leftValues = Util.Functions.MoneyFormat(spliceAmount.slice(0, -2), 0);
      rightValues = spliceAmount.slice(-2);
    } else {
      const newVal = '0000' + spliceAmount;
      leftValues = newVal.slice(-4, -2);
      rightValues = newVal.slice(-2);
    }

    return leftValues + '.' + rightValues;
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

    const remaining = parseFloat(props.consumedLimit);
    const max = props.maxLimit;
    const percentage = ((enteredAmt + remaining) / max) * 100;

    return {
      percentage: percentage > 100 ? 100 : percentage,
      reachMax: percentage > 100,
    };
  };

  /**
   * check if two fields are enabled, this will be based on txn type
   * @returns {boolean}
   */
  const isTwoInputsEnabled = (): boolean => {
    return (
      [Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM].indexOf(
        props.txnType
      ) > -1
    );
  };

  /**
   * Get input field top section label
   * @returns {{label1: string, label2: string}|{label1: string}}
   */
  const getInputFieldsLabels = (): { label1: string, label2?: string } => {
    switch (props.txnType) {
      case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM:
        return {
          label1: t('moneyGram.youSend'),
          label2: t('moneyGram.theyGet'),
        };
      default:
        return { label1: t('general.enterAmt') };
    }
  };

  const onFocus = (id: 0 | 1) => {
    setFocusedInput(id);
  };

  return (
    <>
      <TextInput
        {...getTestId('TextInput.367e6230-6344-4452-9237-f32c570c3ab9')}
        ref={textRef1}
        style={style.textinput}
        value={inputFieldVal}
        autoFocus={true}
        blurOnSubmit={true}
        keyboardType={'numeric'}
        onFocus={onFocus.bind(this, 0)}
        onChangeText={changingAmount.bind(this, 1)}
      />
      {isTwoInputsEnabled() && (
        <TextInput
          {...getTestId('TextInput.84ea23e7-881d-4f64-8ed6-295e3a795ebe')}
          ref={textRef2}
          style={style.textinput}
          value={inputFieldVal2}
          autoFocus={true}
          blurOnSubmit={false}
          keyboardType={'numeric'}
          onFocus={onFocus.bind(this, 1)}
          onChangeText={changingAmount.bind(this, 2)}
        />
      )}

      {isTwoInputsEnabled() === false ? (
        <View
          {...getTestId('View.43b73b63-749a-4087-9fd0-4301533cd55c')}
          style={style.moneySectionContainer}
        >
          <View
            {...getTestId('View.5fae9c32-58a1-41e5-b6ab-7a8b18944cd3')}
            style={style.moneyContainer}
          >
            <Text
              {...getTestId('Text.911899fc-b8a7-423f-b8cb-4c3beddebd6e')}
              size={6}
              weight={'regular'}
              style={{ textAlign: 'center' }}
            >
              {getInputFieldsLabels().label1}
            </Text>
            <TouchableWithoutFeedback
              {...getTestId(
                'TouchableWithoutFeedback.03a3cc08-4a6d-4cf9-a247-1d2dcc99a12c'
              )}
              onPress={() => textRef1.current.focus()}
            >
              <Animated.View
                {...getTestId(
                  'Animated.View.f2d0e06c-165c-4bdd-9012-abfeb5b2c2d4'
                )}
                style={{
                  flexDirection: 'row',
                  justifyContent: 'center',
                  marginTop: 10,
                  transform: [
                    {
                      translateX: props.shakeAnimation.interpolate({
                        inputRange: [0, 0.33, 0.66, 1],
                        outputRange: [0, -20, 20, 0],
                      }),
                    },
                  ],
                }}
              >
                <Amount
                  {...getTestId('Amount.27a829e7-62b0-47a2-bcd3-8787383b5472')}
                  amount={amount}
                  currency={'SAR'}
                  amountStyle={{ fontSize: Util.Functions.FontSize(15) }}
                />
              </Animated.View>
            </TouchableWithoutFeedback>
          </View>
        </View>
      ) : (
        <View
          {...getTestId('View.2bc88f28-40bc-42aa-b788-1313f0b8563e')}
          style={style.moneySectionContainer}
        >
          <View
            {...getTestId('View.b1d86d2d-8f77-4f19-81f1-0e08b29abbd5')}
            style={style.moneyContainer}
          >
            <Text
              {...getTestId('Text.99547c0e-2e19-4241-a676-659b48a907db')}
              size={6}
              weight={focusedInput === 0 ? 'bold' : 'light'}
              style={{ textAlign: 'center' }}
            >
              {getInputFieldsLabels().label1}
            </Text>
            <TouchableWithoutFeedback
              {...getTestId(
                'TouchableWithoutFeedback.1c2d045f-f0fb-4023-a16c-610b101942f4'
              )}
              onPress={() => textRef1.current.focus()}
            >
              <View
                {...getTestId('View.8a0b8736-173c-4af8-9996-1affff504aaf')}
                style={style.moneyFieldBorder}
              >
                <Animated.View
                  {...getTestId(
                    'Animated.View.d83d4627-f23d-42f5-ada8-2e7f549cd061'
                  )}
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'center',
                    marginTop: 10,
                    transform: [
                      {
                        translateX: props.shakeAnimation.interpolate({
                          inputRange: [0, 0.33, 0.66, 1],
                          outputRange: [0, -20, 20, 0],
                        }),
                      },
                    ],
                  }}
                >
                  <Amount
                    {...getTestId(
                      'Amount.e476534c-0847-44d2-a5af-9f40b632245c'
                    )}
                    amount={amount}
                    currency={'SAR'}
                    amountStyle={{ fontSize: Util.Functions.FontSize(15) }}
                  />
                </Animated.View>
              </View>
            </TouchableWithoutFeedback>
          </View>
          <View
            {...getTestId('View.eb3a98ef-6689-4b6a-9d90-d6a9371a8a5b')}
            style={style.moneyContainer}
          >
            <Text
              {...getTestId('Text.4a388907-f92b-4b7e-a529-fab65d6a24d3')}
              size={6}
              weight={focusedInput === 1 ? 'bold' : 'light'}
              style={{ textAlign: 'center' }}
            >
              {getInputFieldsLabels().label2}
            </Text>
            <TouchableWithoutFeedback
              {...getTestId(
                'TouchableWithoutFeedback.eb2cc4de-2cb8-4af4-a9c4-79a45c6d411e'
              )}
              onPress={() => textRef2.current.focus()}
            >
              <View
                {...getTestId('View.07221d5f-c682-4e93-8378-066473677aa5')}
                style={style.moneyFieldBorder}
              >
                <Animated.View
                  {...getTestId(
                    'Animated.View.2ac556d2-f767-4a1f-9d4e-23ae453acabc'
                  )}
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'center',
                    marginTop: 10,
                    transform: [
                      {
                        translateX: props.shakeAnimation.interpolate({
                          inputRange: [0, 0.33, 0.66, 1],
                          outputRange: [0, -20, 20, 0],
                        }),
                      },
                    ],
                  }}
                >
                  <Amount
                    {...getTestId(
                      'Amount.d29dc085-0e00-442a-a490-6f0d8a8116f1'
                    )}
                    amount={amount2}
                    currency={props.amount2Currency}
                    amountStyle={{ fontSize: Util.Functions.FontSize(15) }}
                  />
                </Animated.View>
              </View>
            </TouchableWithoutFeedback>
          </View>
        </View>
      )}
      {props.showAccountInfo && (
        <ProgressBar
          startColor={AppStylesV2.neutrals_100}
          endColor={AppStylesV2.neutrals_100}
          percentage={`${calculateLimitProgress().percentage}%`}
          style={{ borderRadius: 0 }}
        />
      )}
    </>
  );
};
