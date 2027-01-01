//@flow
import * as React from 'react';
import { memo } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { AmountCurrency } from 'src/components/AmountCurrency';
import Icon from 'src/components/IconsV2';
import Images from 'src/components/images';
import { Loader } from 'src/components/Loader';
import Text from 'src/components/TextV2';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';

import styles from './styles';
import { useController } from './useController';
import type { Props } from './types';
import MilestoneProgressBar from '../progressBar';
import Button from 'src/v2/components/atoms/button';

const PrizeBanner = (props: Props): React.Node => {
  const { AppStylesV2 } = useTheme();
  const style = useStyle(styles);
  const { t } = useTranslation();

  const { loading, config, onPlayPrize, hintKey } = useController(props);

  const { info, availableAttempts } = props;
  const {
    isEligible,
    prizeSpendingThreshold,
    totalSpentAmount,
    prizeGameAttempts,
  } = info || {};

  const buttonContent =
    availableAttempts && availableAttempts > 1
      ? t('PlayAttempts.Button', { attempts: availableAttempts })
      : t('PlayNow.Button');
  if (!prizeSpendingThreshold) {
    return null;
  }

  return (
    <View style={style.prizeContainer}>
      <View style={style.prize}>
        <View style={style.banner}>
          <View style={style.topRow}>
            <View style={style.leftContent}>
              <AmountCurrency
                currencyColor={AppStylesV2.content_inverted}
                amountColor={AppStylesV2.content_inverted}
                amount={Number(totalSpentAmount)}
                decimalSize={14}
                currencySize={12}
                amountSize={14}
                withDecimal={!Number.isInteger(totalSpentAmount)}
                currency={t('general.sar')}
                index={0}
                containerStyle={style.amount}
              />
              <Text
                style={style.slash}
                size={14}
                color={AppStylesV2.content_inverted}
                weight={'regular'}
              >
                /
              </Text>
              <AmountCurrency
                currencyColor={AppStylesV2.content_inverted}
                amountColor={AppStylesV2.content_inverted}
                amount={Number(config.milestones[1])}
                decimalSize={14}
                currencySize={12}
                amountSize={14}
                withDecimal={!Number.isInteger(prizeSpendingThreshold)}
                currency={t('general.sar')}
                index={0}
                containerStyle={style.amount}
              />
            </View>
            <View style={style.nextInfo}>
              <Text
                align={'right'}
                size={12}
                color={AppStylesV2.content_inverted}
                weight={'regular'}
              >
                {t('General.Next')}
              </Text>
              <AmountCurrency
                currencyColor={AppStylesV2.content_inverted}
                amountColor={AppStylesV2.content_inverted}
                amount={Number(config.milestones[2])}
                decimalSize={12}
                currencySize={10}
                amountSize={12}
                withDecimal={false}
                currency={t('general.sar')}
                index={0}
                containerStyle={style.amount}
              />
            </View>
          </View>
          <MilestoneProgressBar
            milestones={config.milestones}
            threshold={prizeSpendingThreshold}
            spent={totalSpentAmount || 0}
          />
          <View style={style.bottomInfo}>
            <View style={style.endInfo}>
              <Icon
                name={'hourglass'}
                fill={AppStylesV2.content_inverted}
                width={14}
                height={14}
              />
              <Text
                size={14}
                color={AppStylesV2.content_inverted}
                weight={'regular'}
              >
                {t(hintKey, { value: config.remainingMonthDays })}
              </Text>
            </View>
          </View>
        </View>
        <Images
          name={'PrizeBox'}
          width={57}
          height={55}
          resizeMode={'contain'}
        />
      </View>
      {!!isEligible && (
        <Button
          label={buttonContent}
          appearance={'button_medium'}
          type={'secondary_default'}
          onPress={onPlayPrize}
        />
      )}
      <Loader visible={loading} />
    </View>
  );
};

export default memo(PrizeBanner);
