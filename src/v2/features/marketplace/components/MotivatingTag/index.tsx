import * as React from 'react';
import {useMemo} from 'react';
import styles from './styles';
import {useTheme} from 'src/Theme/useTheme';
import {useTranslation} from 'react-i18next';
import type {MotivatingTagProps} from './types';
import {MotivatingTagRule} from 'src/v2/features/marketplace/components/MotivatingTagFactory/types';
import {
  CashBackType,
  MarketplaceProductType,
} from 'src/v2/features/marketplace/api/marketplace.types';
import Tags, {TagsProps} from 'src/v2/components/atoms/tags';
import {TextSize} from 'src/v2/components/atoms/text';
import {TAG_TYPE} from 'src/v2/components/atoms/tags/constants';
import View from 'src/v2/components/atoms/view';

// type?: TagType;
// label? : LabelTranslationType
// size?: ITextProps['textSize'];
// style?: StyleProp<ViewStyle>;
// IconName?: string;
// skeleton?: boolean;
const MotivatingTag = ({
  tagPayload,
  tagRule,
  productType,
  size,
  with_icon,
}: MotivatingTagProps) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const {cashback_type, cashback_value, discount_rate, bestseller_text} =
    tagPayload ?? {};
  const tagDetails = useMemo(() => {
    const defaultDetails = {
      size: (size === 'small' ? 'XXXS' : 'XS') as TextSize,
    };
    switch (tagRule) {
      case MotivatingTagRule.OUT_OF_STOCK:
        if (productType === MarketplaceProductType.Configurable) {
          return null;
        }
        return {
          ...defaultDetails,
          label: t('OutOfStock.Status'),
          type: 'CANCELED',
          IconName: 'mpOutOfStockV2',
        };
      case MotivatingTagRule.CASH_BACK:
        if (!cashback_value) {
          return null;
        }
        return {
          ...defaultDetails,
          label: t('DigitalPro.CashBack.Label1', {
            value: `${cashback_value}${cashback_type?.toString?.() === CashBackType.PERCENTAGE?.toString?.() ? '%' : ' ' + t('general.sar')}`,
          })?.replace('%%', '%'),
          type: 'COMPLETED',
          IconName: with_icon ? 'offerv2' : undefined,
          size: 'XXS' as TextSize,
        };
      case MotivatingTagRule.DISCOUNT:
        if (
          !discount_rate ||
          isNaN(Number(discount_rate?.replace?.('%', '')))
        ) {
          return null;
        }
        return {
          ...defaultDetails,
          label: t('DigitalPro.CashBack.Label2', '{{value}} off', {
            value: discount_rate,
          }),
          IconName: with_icon ? 'offerv2' : undefined,
          type: 'COMPLETED',
        };
      case MotivatingTagRule.BEST_SELLER:
        if (!bestseller_text) {
          return null;
        }
        return {
          ...defaultDetails,
          label: bestseller_text,
          type: TAG_TYPE.DARK,
          backgroundColor: 'transparent',
          // foregroundColor: AppStylesV2.content_paragraph,
        };
      default:
        return null;
    }
  }, [
    bestseller_text,
    cashback_type,
    cashback_value,
    discount_rate,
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
      label={tagDetails.label}
      size={tagDetails.size}
      type={tagDetails.type}
      IconName={tagDetails.IconName}
    />
  );
};

export default MotivatingTag;
