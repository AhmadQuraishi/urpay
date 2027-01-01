import {MarketplaceProductType} from 'src/v2/features/marketplace/api/marketplace.types';
import type {MotivatingTagPayload} from 'src/v2/features/marketplace/components/MotivatingTagFactory/types';
import type {MotivatingTagRule} from 'src/v2/features/marketplace/components/MotivatingTagFactory/types';

export type MotivatingTagProps = {
  tagPayload: MotivatingTagPayload,
  productType: MarketplaceProductType,
  tagRule: MotivatingTagRule,
  with_icon: boolean,
  size: 'small' | 'medium',
};
