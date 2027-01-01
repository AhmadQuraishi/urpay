
import {StyleProp, ViewStyle} from 'react-native';
import {
  MarketplaceProductType,
  CashBackType,
} from 'src/v2/features/marketplace/api/marketplace.types';

export type ProductCardProps = {
  cardInfo?: ProductCardInfo;
  productType?: MarketplaceProductType;
  iconName?: string;
  onCartButtonPressed?: () => Promise<void>;
  onPress?: () => void;
  containerStyles?: StyleProp<ViewStyle>;
  withHeartButton?: boolean;
  onHeartButtonPressed?: () => void;
  titleNumberOfLines?: number;
  iconSize?: number;
  productAdded?: boolean;
  index: number;
};

export type ProductCardInfo = {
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
  bestseller_text?: string | null | void;
  discount_rate?: string | null | void;
  cashback_value?: number | null | void;
  cashback_type?: CashBackType | null | void;
  is_in_stock?: boolean | null | void;
  inStock?: boolean;
  is_virtual_product?: number;
  type_id?: MarketplaceProductType;
};
