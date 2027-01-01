//@flow

import type {Node} from 'react';
import React from 'react';
import {useTranslation} from 'react-i18next';
import {StyleSheet, View} from 'react-native';
import Text from 'src/components/TextV2/TextV2';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import {getScreenHight, getScreenWidth} from 'urpay/utils/dimensionsUtil';
import {AmountCurrency} from '../../../components/AmountCurrency';

type Props = {
  amount: number,
};

export const GameCardBack = ({amount}: Props): Node => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const styles = useStyle(style);

  return (
    <View style={styles.cardContainer}>
      <View style={styles.cardInner}>
        <Text size="16" weight="bold" color={AppStylesV2.new_color_72}>
          {t('Eidiya.Received.Title3')}
        </Text>
        <AmountCurrency
          index={0}
          currency={t('general.sar')}
          amount={amount}
          amountColor={AppStylesV2.content_inverted}
          currencyColor={AppStylesV2.content_inverted}
          amountSize={32}
          currencySize={32}
        />
        <Text
          style={{textAlign: 'center'}}
          size="12"
          color={AppStylesV2.eid_solid_white}>
          {t('Eidiya.Received.Description2')}
        </Text>
      </View>
    </View>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    cardContainer: {
      width: getScreenWidth(70),
      height: getScreenHight(20),
      borderRadius: 24,
      padding: 8,
      backgroundColor: AppStylesV2.new_color_23,
    },
    cardInner: {
      borderWidth: 1,
      borderColor: AppStylesV2.eid_solid_white,
      borderRadius: 24,
      alignItems: 'center',
      padding: AppStylesV2.page_padding,
      justifyContent: 'space-between',
      flex: 1,
    },
  });
