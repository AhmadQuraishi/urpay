import * as React from 'react';
import {useCallback} from 'react';
import {View} from 'react-native';
import styles from './styles';
import type {MotivatingTagFactoryProps} from './types';
import {MarketplaceProductType} from 'src/v2/features/marketplace/api/marketplace.types';
import MotivatingTag from 'src/v2/features/marketplace/components/MotivatingTag';
import {MotivatingTagRule} from './types';

const MotivatingTagFactory = ({
  tagPayload,
  productType,
  rules = [MotivatingTagRule.DEFAULT],
  size = 'small',
  with_icon = false,
}: MotivatingTagFactoryProps) => {
  const getTagRuleFromDefaultRule = useCallback(() => {
    //to make sure it is passed as false, if not passed, item is in stock
    if (
      productType !== MarketplaceProductType.Configurable &&
      tagPayload.is_in_stock === false
    ) {
      return MotivatingTagRule.OUT_OF_STOCK;
    }
    if (
      tagPayload.bestseller_rank &&
      typeof tagPayload.bestseller_rank === 'number'
    ) {
      return MotivatingTagRule.BEST_SELLER;
    }

    if (tagPayload.cashback_type) {
      return MotivatingTagRule.CASH_BACK;
    }
    if (tagPayload.discount_rate) {
      return MotivatingTagRule.DISCOUNT;
    }
    return null;
  }, [productType, tagPayload]);

  const renderTags = useCallback(() => {
    return rules.map((rule) => {
      const tagRule =
        rule === MotivatingTagRule.DEFAULT ? getTagRuleFromDefaultRule() : rule;

      if (!tagRule) {
        return null;
      }
      return (
        <MotivatingTag
          productType={productType}
          tagPayload={tagPayload}
          tagRule={tagRule}
          with_icon={with_icon}
          size={size}
        />
      );
    });
  }, [
    rules,
    getTagRuleFromDefaultRule,
    productType,
    tagPayload,
    size,
    with_icon,
  ]);

  return <View style={styles.container}>{renderTags()}</View>;
};

export default MotivatingTagFactory;
