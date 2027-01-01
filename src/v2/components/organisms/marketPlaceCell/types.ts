// @flow

import {ViewStyle} from 'react-native';
import type {
  MarketplaceProductType,
  CashBackType,
} from 'src/features/marketplace/api/marketplace.types';

export type IProductCardProps = {
  cardInfo?: IProductCardInfo;
  productType?: MarketplaceProductType;
  iconName?: string;
  onCartButtonPressed?: (sku: string) => Promise<void>;
  onPress?: () => void;
  containerStyles?: ViewStyle;
  withHeartButton?: boolean;
  onHeartButtonPressed?: () => Promise<void>;
  titleNumberOfLines?: number;
  iconSize?: number;
  productAdded?: boolean;
  index: number;
};

export type IProductCardInfo = {
  imageUrl?: string;
  name?: string;
  category?: string;
  price?: string;
  priceLabel?: string;
  isSkeltonPlaceholder?: boolean;
  special_price?: number;
  sku?: string;
  storeFrontName?: string;
  bestseller_rank?: number | void;
  discount_rate?: string | null | void;
  cashback_value?: number | null | void;
  cashback_type?: CashBackType | null | void;
  is_in_stock?: boolean | null | void;
  inStock?: boolean;
  is_virtual_product?: number;
  type_id?: MarketplaceProductType;
};
