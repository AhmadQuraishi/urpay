import {StyleProp, ViewStyle} from 'react-native';
import type {
  MarketplaceProduct,
  ConfigurableProductOption,
} from 'src/v2/features/marketplace/api/marketplace.types';

export type ProductDetailsWithControlsProps = {
  productDetails?: MarketplaceProduct | void;

  optionsGroup: ConfigurableProductOption[] | void;
  selectedOptions: Record<string, string>;
  onOptionSelected: (attribute_id: string, value_index: string) => void;
  containerStyle?: StyleProp<ViewStyle>;
};
