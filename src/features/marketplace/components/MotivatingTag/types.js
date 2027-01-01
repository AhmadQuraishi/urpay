// @flow
import {MarketplaceProductType} from 'src/features/marketplace/api/marketplace.types';
import type {MotivatingTagPayload} from 'src/features/marketplace/components/MotivatingTagFactory/types';
import type {MotivatingTagRule} from 'src/features/marketplace/components/MotivatingTagFactory/types';

export type MotivatingTagProps = {
  tagPayload: MotivatingTagPayload,
  productType: MarketplaceProductType,
  tagRule: MotivatingTagRule,
  with_icon: boolean,
  size: 'small' | 'medium',
};
