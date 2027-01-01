//@flow
import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {View, StyleSheet} from 'react-native';
import {useTranslation} from 'react-i18next';
import {AmountCurrency} from '../../../components/AmountCurrency';
import Icon from '../../../components/IconsV2';
import {getCurrencyVal} from '../Functions';
import Text from 'src/components/TextV2/TextV2';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  label: string,
  icon?: string,
  size?: Number,
  style?: any,
  containerStyle?: any,
  amount?: number | string,
  currency?: string,
};

const ExpensesCard = (props: Props) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const currency = getCurrencyVal(props?.currency, t);
  return (
    <View
      {...getTestId('View.923848d9-0b5b-48cc-972e-980ea9a0179a')}
      style={[styles.analyticBox, props?.containerStyle]}>
      <View
        {...getTestId('View.9978e31c-bf78-429a-be0b-b51a81e5e929')}
        style={{
          width: props?.size,
          height: props?.size,
          alignItems: 'center',
          justifyContent: 'center',
          marginRight: 8,
          borderRadius: props?.size / 2,
          backgroundColor: props.color || AppStylesV2.primary,
        }}>
        <Icon
          {...getTestId('Icon.f026adfd-9767-4ada-8d7c-71524ee437c1')}
          height={props?.size / 2 - 4}
          width={props?.size / 2 - 4}
          name={props?.icon}
          style={props?.style}
        />
      </View>
      <View {...getTestId('View.a1e336fd-1029-4b67-b3bc-94ff8462af39')}>
        <Text
          {...getTestId('Text.735b477f-1bc7-4dca-9208-668704b59b6d')}
          size={'14'}
          style={{marginBottom: 6}}>
          {props?.label}
        </Text>
        <AmountCurrency
          {...getTestId('AmountCurrency.5559d091-ec91-4e38-9a72-7d395e09bc25')}
          currency={currency}
          amount={props?.amount}
          amountColor={AppStylesV2.content_heading}
          currencyColor={AppStylesV2.content_heading}
          currencyStyle={styles.currencyStyle}
          amountStyleStyle={styles.amountStyle}
          amountSize={14}
          currencySize={10}
        />
      </View>
    </View>
  );
};

export default ExpensesCard;

const styles = StyleSheet.create({
  analyticBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  currencyStyle: {
    fontWeight: 'normal',
    marginBottom: 2,
  },
  amountStyle: {fontWeight: 'normal'},
});
