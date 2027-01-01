import React, { useMemo } from 'react';
import { memo } from 'react';
import { StyleSheet } from 'react-native';

import { Util } from 'src/util';

import { useTheme } from 'src/Theme/useTheme';
import { useStyle } from 'src/Theme/useStyle';
import Button from 'src/v2/components/atoms/button';
import View from 'src/v2/components/atoms/view';
import Card from 'src/v2/components/atoms/card';
import Text from 'src/v2/components/atoms/text';
import Icon from 'src/v2/components/atoms/media/icon';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import InsufficientBalanceModal from 'src/v2/components/templates/sheets/InsufficientBalanceModal';
import InfoModal from 'src/v2/components/templates/sheets/infoModal';
import { ControllerProps, usePlanItemController } from './useController';

const PlanItem: React.FC<ControllerProps> = (props) => {
  const { AppStylesV2 } = useTheme();
  const style = useStyle(styles);

  const { loading, plan } = props;
  const { originalPriceWithVatAmount, periodCode, durationInMonth } = plan;

  const periodAmount = useMemo(
    () => Util.Functions.MoneyFormat(originalPriceWithVatAmount, 2),
    []
  );

  const monthlyAmount = useMemo(
    () =>
      Util.Functions.MoneyFormat(
        originalPriceWithVatAmount / durationInMonth,
        2
      ),
    []
  );

  const billedText = useMemo(() => {
    if (durationInMonth === 3) {
      return 'neoC&P.PremPlan.Label5';
    } else if (durationInMonth === 6) {
      return 'neoC&P.PremPlan.Label8';
    } else if (durationInMonth === 12) {
      return 'neoC&P.PremPlan.Label7';
    }
    return 'neoC&P.PremPlan.Label3';
  }, []);

  const badge =
    periodCode === '3'
      ? {
          label: {
            key: 'Trending.Status',
          },
          icon: 'flameOutlined',
          bg: AppStylesV2.premium,
          textColor: AppStylesV2.content_inverted,
          iconColor: AppStylesV2.content_inverted,
        }
      : periodCode === '4'
      ? {
          label: { key: 'BestValue.Tag' },
          icon: 'lightning',
          bg: AppStylesV2.background_light_warning,
          textColor: AppStylesV2.secondary_yellow_500,
          iconColor: AppStylesV2.secondary_yellow_500,
        }
      : null;

  const {
    modalRef,
    insufficientRef,
    subTitle,
    description,
    onBack,
    onPressSelect,
  } = usePlanItemController(props);

  return (
    <>
      <Card key={periodCode} style={style.card}>
        <View style={style.header}>
          <View style={style.titleRow}>
            <Text
              skeleton={loading}
              weight={'medium'}
              label={description}
              color={AppStylesV2.content_action}
              textSize={'M'}
            />
            {badge && (
              <View style={[style.badge, { backgroundColor: badge.bg }]}>
                <Icon
                  name={badge.icon}
                  width={14}
                  height={14}
                  fill={badge.iconColor}
                />
                <Text
                  label={badge.label}
                  weight={'medium'}
                  textSize={'XS'}
                  color={badge.textColor}
                />
              </View>
            )}
          </View>
          <View skeleton={loading} style={style.priceContainer}>
            <AmountLabel
              skeleton={loading}
              amount={monthlyAmount}
              amountSize={'XXL'}
              currencySize={'XL'}
              textColor={AppStylesV2.content_heading}
            />
            <Text
              skeleton={loading}
              weight={'medium'}
              label={{ key: 'neoC&P.PremPlan.Label2' }}
              color={AppStylesV2.content_body}
              textSize={'L'}
              style={style.currencyText}
            />
          </View>
          <View style={{ flexDirection: 'row' }}>
            {monthlyAmount !== periodAmount && (
              <AmountLabel
                skeleton={loading}
                amount={periodAmount}
                amountSize={'S'}
                currencySize={'S'}
                decimalSize={'XS'}
                textColor={AppStylesV2.content_heading}
              />
            )}
            <Text
              skeleton={loading}
              weight={'medium'}
              label={{ key: billedText }}
              color={AppStylesV2.content_paragraph}
              textSize={'S'}
            />
          </View>
        </View>
        <View skeleton={loading}>
          <Button
            disabled={loading}
            appearance={'button_large'}
            label={{ key: 'Select.Button' }}
            type={'primary_default'}
            onPress={onPressSelect}
          />
        </View>
      </Card>
      <InsufficientBalanceModal ref={insufficientRef} />
      <InfoModal
        ref={modalRef}
        isOpen={false}
        titleLabel={{ key: 'Not eligible' }}
        messageLabel={{ key: 'neoC&P.BBDelete.Des1' }}
        icon={{
          name: 'LockClosed',
          color: AppStylesV2.content_action,
          backgroundColor: AppStylesV2.background_light_accent,
        }}
        primaryButton={{
          type: 'primary_default',
          label: { key: 'Back.Button' },
          action: onBack,
        }}
      />
    </>
  );
};

const styles = (AppStylesV2: any) =>
  StyleSheet.create({
    card: {
      paddingVertical: AppStylesV2.page_padding,
    },
    header: {
      marginBottom: AppStylesV2.page_padding,
      justifyContent: 'space-between',
    },
    titleRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    badge: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 20,
    },
    priceContainer: {
      flexDirection: 'row',
      alignItems: 'baseline',
      marginTop: 4,
    },
    currencyText: {
      marginBottom: 5,
    },
  });

export default memo(PlanItem);
