// @flow
import * as React from 'react';
import {useCallback} from 'react';
import {View} from 'react-native';
import styles from './styles';
import type {MotivatingTagFactoryProps} from './types';
import {MarketplaceProductType} from 'src/features/marketplace/api/marketplace.types';
import MotivatingTag from 'src/features/marketplace/components/MotivatingTag';
import {MotivatingTagRule} from './types';

const MotivatingTagFactory = ({
  tagPayload,
  productType,
  rules = [MotivatingTagRule.DEFAULT],
  size = 'small',
  with_icon = false,
}: MotivatingTagFactoryProps): React.Node => {
  const getTagRuleFromDefaultRule = useCallback(
    (rule: MotivatingTagRule) => {
      switch (rule) {
        default:
        case MotivatingTagRule.DEFAULT:
          //to make sure it is passed as false, if not passed, item is in stock
          if (
            productType !== MarketplaceProductType.Configurable &&
            tagPayload.is_in_stock === false
          ) {
            return MotivatingTagRule.OUT_OF_STOCK;
          }
          if (tagPayload.cashback_type) {
            return MotivatingTagRule.CASH_BACK;
          }
          if (tagPayload.discount_rate) {
            return MotivatingTagRule.DISCOUNT;
          }
          return null;
      }
    },
    [
      productType,
      tagPayload.cashback_type,
      tagPayload.discount_rate,
      tagPayload.is_in_stock,
    ],
  );

  const renderTags = useCallback(() => {
    return rules.map((rule, index) => {
      const tagRule =
        rule === MotivatingTagRule.DEFAULT
          ? getTagRuleFromDefaultRule(rule)
          : rule;

      if (!tagRule) {
        return null;
      }
      return (
        <MotivatingTag
          key={`${tagRule}-${index}`}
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
