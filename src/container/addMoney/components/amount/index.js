// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useEffect, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {TextInput, View} from 'react-native';

import {PageSpace} from 'urpay/components';
import {Util} from 'urpay/utils';

import {SuggestedAmounts} from 'src/components/suggestedAmounts';
import Text from 'src/components/TextV2';
import BottomStickyButton from 'src/features/sadad/components/bottomStickyButton';

import style from './styles';
import {topupUtils} from '../../utils';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import type {ViewStyle} from 'react-native/Libraries/StyleSheet/StyleSheet';

type Props = {
  hint?: string,
  amount?: string,
  onUpdateAmount: (string) => any,
  validation?: {
    whole: number,
    decimal: number,
  },
};

type InputProps = {
  hint?: string,
  value?: string,
  onChangeText: (string) => any,
  inputContainerStyle?: ViewStyle,
  inputStyle?:ViewStyle
};

const SCREEN_HEIGHT = Util.Functions.GetDeviceDimensions().height;

export const AmountInput = (props: InputProps): React.Node => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {t} = useTranslation();

  return (
    <>
      <PageSpace {...getTestId('PageSpace.YzliZGE5MGItMTZh')} size={32} />
      <Text
        {...getTestId('Text.YzVhZjJiMDQtYWUx')}
        weight={'regular'}
        align={'center'}
        size={12}
        color={AppStylesV2.content_paragraph}>
        {t('SadadN.RegularPay.Title')}
      </Text>
      <View
        {...getTestId('View.MWVkZGMxNmQtMzlh')}
        style={[styles.inputContainer, props.inputContainerStyle]}>
        <TextInput
          {...getTestId('TextInput.ZGY2YzZmOTMtOWI5')}
          placeholder={'0.00'}
          type={'number'}
          keyboardType={'numeric'}
          value={props.value}
          autoFocus
          blurOnSubmit
          onChangeText={props.onChangeText}
          style={[styles.input,props.inputStyle]}
          placeholderTextColor={AppStylesV2.content_disabled}
        />
        <Text
          {...getTestId('Text.Y2Y3YjIyNWQtZjgy')}
          size={'34'}
          weight={'light'}
          style={{marginLeft: 5}}
          color={
            props.value
              ? AppStylesV2.content_heading
              : AppStylesV2.content_disabled
          }>
          {t('general.sar')}
        </Text>
      </View>
      <Text
        {...getTestId('Text.YjA3ODUwYzEtN2Ri')}
        style={{marginHorizontal: 10}}
        weight={'regular'}
        align={'center'}
        size={12}
        color={AppStylesV2.content_heading}>
        {props.hint}
      </Text>
    </>
  );
};

const EnterAmount = (props: Props): React.Node => {
  const {validation, amount,inputStyle} = props;
  const [value, setValue] = useState(null);
  const amountSuggestions = Util.RemoteConfig.getTopUpAmountSuggestions(false);

  useEffect(() => {
    setValue(
      amount && amount !== '0' && amount !== '0.00' ? String(amount) : ''
    );
  }, [amount]);

  const onEnterAmount = (val: string) => {
    val = Util.Functions.ConvertArabicNumberToEnglish(val);
    if (
      !isNaN(val) &&
      topupUtils.ValidateAmount(val, validation?.whole, validation?.decimal)
    ) {
      setValue(val);
    }
  };

  return (
    <>
      <AmountInput
        {...getTestId('AmountInput.YjU0MWQ5OGEtMWU2')}
        value={value}
        onChangeText={onEnterAmount}
        hint={props.hint}
        inputStyle={inputStyle}
      />
      <BottomStickyButton
        {...getTestId('BottomStickyButton.MmJkMWVhM2ItMTZh')}
        onPress={() => props.onUpdateAmount(value)}
        label={'Save.Button'}
        disabled={!value || !(parseFloat(value) > 0)}
        withKeyboardHandling={SCREEN_HEIGHT > 800}>
        <>
          <PageSpace {...getTestId('PageSpace.ZDcxOGRiZmUtYTJj')} size={16} />
          <SuggestedAmounts
            {...getTestId('SuggestedAmounts.OTk5M2I1MDctYjQ4')}
            containerStyle={{justifyContent: 'space-between'}}
            setAmount={(val) => onEnterAmount(val?.substring?.(1))}
            amount={amountSuggestions.topupSuggestions}
          />
        </>
      </BottomStickyButton>
    </>
  );
};

export default EnterAmount;
