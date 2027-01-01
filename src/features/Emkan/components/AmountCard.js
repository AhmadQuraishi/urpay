//@flow

import type {Node} from 'react';

import {Util} from '../../../util';

import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {StyleSheet, View} from 'react-native';
import {AmountCurrency} from '../../../components/AmountCurrency';
import Text from '../../../components/TextV2/TextV2';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

type Props = {amount: number, label?: string};

export const AmountCard = ({amount, label}: Props): Node => {
  const {t} = useTranslation();
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);

  return (
    <View style={styles.container}>
      <Text color={AppStylesV2.dark} style={styles.text}>
        {label}
      </Text>
      <AmountCurrency
        currency={t('general.sar')}
        index={0}
        amount={Util.Functions.MoneyFormat(amount)}
        amountColor={AppStylesV2.dark}
        currencyColor={AppStylesV2.dark}
        amountSize={42}
        currencySize={24}
        amountStyle={{marginBottom: -4}}
      />
    </View>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    text: {opacity: 0.6},
    container: {
      backgroundColor: AppStylesV2.background_accent,
      alignItems: 'center',
      padding: AppStylesV2.page_padding,
      gap: 20,
      borderRadius: 20,
    },
  });
