// @flow
import * as React from 'react';
import {useMemo} from 'react';
import styles from './styles';
import Tags from 'src/components/TagsV2';
import {useTheme} from 'src/Theme/useTheme';
import {useTranslation} from 'react-i18next';
import type {MotivatingTagProps} from './types';
import {MotivatingTagRule} from 'src/features/marketplace/components/MotivatingTagFactory/types';
import {
  CashBackType,
  MarketplaceProductType,
} from 'src/features/marketplace/api/marketplace.types';

const MotivatingTag = ({
  tagPayload,
  tagRule,
  productType,
  size,
  with_icon,
}: MotivatingTagProps): React.Node => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const {cashback_type, cashback_value, discount_rate} = tagPayload ?? {};
  const tagDetails = useMemo(() => {
    const defaultDetails = {
      textSize: size === 'small' ? '8' : '12',
    };
    switch (tagRule) {
      case MotivatingTagRule.OUT_OF_STOCK:
        if (productType === MarketplaceProductType.Configurable) {
          return null;
        }
        return {
          ...defaultDetails,
          title: t('OutOfStock.Status'),
          backgroundColor: AppStylesV2.background_light_negative,
          foregroundColor: AppStylesV2.content_negative,
        };
      case MotivatingTagRule.CASH_BACK:
        if (!cashback_value) {
          return null;
        }
        return {
          ...defaultDetails,
          title: t('DigitalPro.CashBack.Label1', {
            value: `${cashback_value}${cashback_type?.toString?.() === CashBackType.PERCENTAGE?.toString?.() ? '%' : ' ' + t('general.sar')}`,
          })?.replace('%%', '%'),
          backgroundColor: AppStylesV2.background_light_positive,
          foregroundColor: AppStylesV2.content_positive,
          icon: with_icon ? 'offerv2' : undefined,
          textSize: '10',
        };
      case MotivatingTagRule.DISCOUNT:
        if (!discount_rate || isNaN(discount_rate?.replace?.('%', ''))) {
          return null;
        }
        return {
          ...defaultDetails,
          title: t('DigitalPro.CashBack.Label2', '{{value}} off', {
            value: discount_rate,
          }),
          backgroundColor: AppStylesV2.background_light_positive,
          foregroundColor: AppStylesV2.content_positive,
          icon: with_icon ? 'offerv2' : undefined,
        };
      default:
        return null;
    }
  }, [
    AppStylesV2,
    cashback_type,
    cashback_value,
    discount_rate,
    productType,
    size,
    t,
    tagRule,
    with_icon,
  ]);

  if (!tagDetails) {
    return null;
  }

  return (
    <Tags
      index={0}
      textColor={tagDetails.foregroundColor}
      bgColor={tagDetails.backgroundColor}
      textSize={tagDetails.textSize}
      text={tagDetails.title}
      style={size === 'small' ? styles.tagStyles : styles.mediumTagStyles}
      icon={tagDetails.icon}
      iconSize={14}
      iconColor={tagDetails.foregroundColor}
    />
  );
};

export default MotivatingTag;
