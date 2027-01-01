import type {
  MarketplaceProduct,
  ConfigurableProductOption,
  ConfigurableProductOptionValue,
} from 'src/v2/features/marketplace/api/marketplace.types';

export type ProductTitleWithControlsProps = {
  productDetails?: MarketplaceProduct | void,
  addQuantity: (valueToAdd: number) => void,
  quantity: number,

  colorsOptions: ConfigurableProductOption | void,
  selectedOptions: Record<string, string>,
  onColorSelected: (option: ConfigurableProductOptionValue) => void,
  onSharePressed: () => void,
};
