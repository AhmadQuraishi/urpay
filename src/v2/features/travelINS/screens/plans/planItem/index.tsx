import React, { useMemo } from 'react';
import { useTheme } from 'src/Theme/useTheme';
import { useStyle } from 'src/Theme/useStyle';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import Avatar from 'src/v2/components/atoms/avatar';
import Card from 'src/v2/components/atoms/card';
import Link from 'src/v2/components/atoms/link';
import RadioButton from 'src/v2/components/atoms/radioButton';
import Text from 'src/v2/components/atoms/text';
import View from 'src/v2/components/atoms/view';
import type { ICellViewProps } from 'src/v2/components/molecules/cellView';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import type { TravelINSPlan } from '../useController';
import styles from '../styles';
import TravelINSUtils from 'src/v2/features/travelINS/utils/functions.ts';
import { Util } from 'src/util';

type PlanItemProps = {
  plan: TravelINSPlan;
  index: number;
  expanded: boolean;
  selected: boolean;
  onSelect: () => void;
  onToggleBenefits: () => void;
};

const VISIBLE_BENEFITS = 3;

const PlanItem: React.FC<PlanItemProps> = ({
  plan,
  index,
  expanded,
  selected,
  onSelect,
  onToggleBenefits,
}) => {
  const { AppStylesV2 } = useTheme();
  const viewStyle = useStyle(styles);

  const {
    benefits = [],
    title,
    color,
  } = useMemo(() => {
    const config = TravelINSUtils.GetPlanConfig(plan.PlanTypeId!);
    return {
      benefits: config.benefits || [],
      title: config.title || plan.PlanType!,
      color: config.color || AppStylesV2.primary,
    };
  }, [plan, AppStylesV2]);

  const visibleBenefits = useMemo(() => {
    return expanded ? benefits : benefits.slice(0, VISIBLE_BENEFITS);
  }, [expanded, benefits]);

  const benefitRows = useMemo<ICellViewProps[]>(
    () =>
      visibleBenefits.map((key) => ({
        id: key,
        title: { key },
        titleSize: 'S',
        titleLines: 3,
        avatar: {
          iconName: 'TickMark',
          fill: AppStylesV2.content_inverted,
          backgroundColor: AppStylesV2.primary,
          size: 'xxs',
        },
      })),
    [AppStylesV2, visibleBenefits]
  );

  return (
    <Card style={viewStyle.card}>
      <View style={viewStyle.planHeader}>
        <Avatar
          iconName="SecureII"
          size="small"
          fill={AppStylesV2.content_inverted}
          backgroundColor={color}
          style={viewStyle.planIcon}
        />
        <View style={viewStyle.planDetails}>
          <Text
            label={{ key: title }}
            textSize="S"
            color={AppStylesV2.content_paragraph}
          />
          <View style={viewStyle.priceRow}>
            <AmountLabel
              amount={Util.Functions.MoneyFormat(plan.TotalPremium || 0, 2)}
              currency="SAR"
              amountSize="L"
              currencySize="S"
              decimalSize="S"
              textColor={AppStylesV2.content_heading}
            />
          </View>
        </View>
        <RadioButton
          id={`plan-${index}`}
          selected={selected}
          onSelect={onSelect}
          size="medium"
          style={viewStyle.radio}
        />
      </View>

      <View style={viewStyle.benefitsSection}>
        <CardDetails
          header={{
            label: { key: 'neopC&P.PlanGold.Section1' },
          }}
          data={benefitRows}
          withCard={false}
        />
        <Link
          label={
            benefits.length > VISIBLE_BENEFITS
              ? {
                  key: expanded ? 'Home.ViewLess' : 'ViewMore.Button',
                }
              : ''
          }
          textSize="S"
          align="center"
          style={viewStyle.moreButton}
          onPress={onToggleBenefits}
        />
      </View>
    </Card>
  );
};

export default React.memo(PlanItem);
