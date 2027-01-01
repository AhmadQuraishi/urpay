
import getTestId from 'urpay/utils/getTestId';
import {I18nManager, Platform, StyleSheet, TextInput, View} from 'react-native';
import Text from 'src/components/TextV2';
import React, {useEffect, useRef} from 'react';
import {useTheme} from 'src/Theme/useTheme';
import languageUtil from 'urpay/utils/languageUtil';

export default React.forwardRef(function (props, ref) {
  const {AppStylesV2} = useTheme();
  const {
    currency,
    isSar,
    style,
    setAmount: setAmountExternal,
    fontSize,
    value,
  } = props;
  const amountRef = useRef();
  React.useImperativeHandle(
    ref,
    () => ({
      setAmount: (val) => {
        const finalAmount = getFinalAmount(val);
        MoneyFormat(finalAmount);
      },
    }),
    [amountRef.current]
  );

  const [amount, setAmount] = React.useState(value || '');
  const [displayAmount, setDisplayAmount] = React.useState(value || 0.0);

  useEffect(() => {
    if (amountRef.current) {
      let keyboardTimeOut = setTimeout(() => {
        amountRef?.current?.focus?.();
      }, 500);

      return () => clearTimeout(keyboardTimeOut);
    }
  }, [amountRef?.current]);

  useEffect(() => {
    setAmountExternal(amount);
  }, [amount]);
  const getFinalAmount = (value) => {
    let strNum = Number(value);
    let ar = '٠١٢٣٤٥٦٧٨٩'.split('');
    let en = '0123456789'.split('');

    //to change the arabic numbers
    strNum = value?.replace(/[٠١٢٣٤٥٦٧٨٩]/g, (x) => en[ar.indexOf(x)]);

    //to add the decimal value
    const val = strNum?.replace(/([^0-9.]+)/, '')?.replace(/^(0|\.)/, '');
    const match = /(\d{0,8})[^.]*((?:\.\d{0,2})?)/g.exec(val);
    return match[1] + match[2];
  };
  const MoneyFormat = (amount) => {
    let newVal = amount;

    if (newVal.endsWith('.')) {
      setAmount(newVal);
      setDisplayAmount(newVal);
      return;
    }

    if (newVal.includes('.')) {
      const parts = newVal.split('.');
      if (parts[1].length > 2) {
        newVal = parts[0] + '.' + parts[1].substring(0, 2);
      }
    }

    setAmount(newVal);

    let formattedAmount = new Intl.NumberFormat('en', {
      minimumFractionDigits: newVal.includes('.')
        ? Math.min(2, newVal.split('.')[1].length)
        : 0,
      maximumFractionDigits: 2,
    }).format(parseFloat(newVal));

    setDisplayAmount(formattedAmount === 'NaN' ? 0 : formattedAmount);
  };

  const onInputChange = (value) => {
    const finalAmount = getFinalAmount(value);
    MoneyFormat(finalAmount);
  };
  return (
    <View

{...getTestId('View.47cf34bc-6725-4963-aa5a-2babbe7a69a1')}
      style={[
        {
          justifyContent: 'center',
          alignItems: 'flex-end',
          flexDirection: isSar && !languageUtil.isRTL() ? 'row-reverse' : 'row',
        },
        style,
      ]}>
      <View
{...getTestId('View.f409781c-b63b-4b7a-a923-c86d57d29822')}
>
 
        <Text

{...getTestId('Text.f75f3c0e-7234-4d1c-b02f-d7a8f7858884')}
          style={[
            styles.inputField,
            {
              fontSize: amount?.length >= 10 ? 32 : 39,
              paddingHorizontal: AppStylesV2.page_padding,
            },
          ]}
          color={
            amount ? AppStylesV2.content_heading : AppStylesV2.content_paragraph
          }>
          {amount ? displayAmount : '0.00'}
        </Text>
        <TextInput

{...getTestId('TextInput.da2d517d-cfb5-425c-8b20-8c992de62dd0')}
          ref={amountRef}
          autoFocus={Platform.OS === 'android'}
          placeholder={''}
          type={'number'}
          keyboardType={'numeric'}
          value={amount}
          textAlign={'right'}
          selectTextOnFocus={false}
          name={'amount'}
          onChangeText={(val) => onInputChange(val)}
          style={[
            styles.inputField,
            {
              position: 'absolute',
              width: '100%',
              letterSpacing: 10,
              fontSize: amount?.length >= 10 ? 32 : fontSize || 39,
              color: 'transparent',
              backgroundColor: 'transparent',
              zIndex: 2,
              opacity: 0,
            },
          ]}
          placeholderTextColor={AppStylesV2.content_inverted}
        />
      </View>

      <Text

{...getTestId('Text.1075723d-ada4-4a35-a3a7-e66adb6817f9')}
        style={[
          styles.inputField,
          {
            fontSize: isSar ? 30 : amount?.length >= 10 ? 32 : 39,
          },
        ]}
        color={
          amount ? AppStylesV2.content_heading : AppStylesV2.content_paragraph
        }>
        {currency}
      </Text>
    </View>
  );
});
const styles = StyleSheet.create({
  inputField: {
    padding: 0,
    borderWidth: 0,
    shadowOpacity: 0,
    borderBottomWidth: 0,
    backgroundColor: 'transparent',
    elevation: 0,
    // fontWeight: '400',
    maxWidth: 400,
  },
  viewInputField: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    marginBottom: 24,
    marginRight: 90,
  },
});
