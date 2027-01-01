import {
  MarketplaceProductFullDetails,
  ConfigurableProductChild,
  ConfigurableProductOption,
  ConfigurableProductOptionValue,
} from 'src/v2/features/marketplace/api/marketplace.types';
import type {ItemSpec} from 'src/v2/features/marketplace/physical/components/ProductTechnicalSpecs/types';
import {MixedPriceType} from 'src/v2/features/marketplace/screens/productDetails/types';
import {DigitalProductDetailsParams} from 'src/v2/features/marketplace/components/productDetails/types';

export type PhysicalProductDetailsParams = {
  sku: string;
};

export type UseProductDetailsController = {
  selectedOptions: Record<string, string>;
  colorsOptions: ConfigurableProductOption | void;
  otherOptions: ConfigurableProductOption[] | void;
  productMainImages: string[];
  specs: ItemSpec[];
  addQuantity: (valueToAdd: number) => void;
  onProductVariationSelected: (
    attribute_id: string,
    value_index: string
  ) => void;
  is_in_stock: boolean | void;
  onSelectColor: (index: number) => void;
  availableColors: string[];
  selectedColorIndex: number;
};

export type PhysicalProductDetailsProps = DigitalProductDetailsParams & {
  updateQuantity: (qty: number) => void;
  quantity: number;
  productDetails?: MarketplaceProductFullDetails;
  updateCurrentProductDetails: (
    productSku: string
  ) => Promise<MarketplaceProductFullDetails | null>;
  setScreenTitle: (title: string) => void;
  onSharePressed: () => void;
  setPrice: (price: MixedPriceType) => void;
};

export type ConfigurableProductChildWithSku = ConfigurableProductChild & {
  sku: string;
};

export const PRODUCT_CONFIGURATION_COLOR_LABEL_VALUES = ['color', 'اللون'];

export const TECHNICAL_SPECS_CUSTOM_ATTRIBUTES_BLACK_LIST = [
  'seller_id',
  'image',
  'auxiliary',
  'gallery_image',
  'thumbnail',
  'small_image',
  'miniature',
  'swatch_image',
  'description_image',
  'category_ids',
  'vendor_country',
  'merchant_name',
  'categories',
  'family',
  'brand',
  'special_price',
  'special_from_date',
  'special_to_date',
  'description',
  'arb_subcategory',
];
