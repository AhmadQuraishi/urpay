import * as React from 'react';
import {StyleProp, ViewStyle} from 'react-native';
import {
  GetProductListConfig,
  SearchItem,
  DigitalProductPlaceholder,
  ProductSourceType,
} from 'src/v2/features/marketplace/api/marketplace.types';

export type MarketplaceProductsListProps = {
  productsConfiguration?: GetProductListConfig;
  contentContainerStyle?: StyleProp<ViewStyle>;
  withPagination?: boolean;
  listEmptyComponent?: () => React.ReactNode;
  iconName?: string;
  iconSize?: number;
  onCartButtonPressed?: (
    item: SearchItem | DigitalProductPlaceholder | null
  ) => Promise<void> | void;
  maxItemCount?: number | void;
  onSearchResultsChanged?: (props: {total_count: number | null}) => void;
  onProductCardPress?: (params: ProductCardParams) => void;
};

export type ProductCardParams = {
  sku: string;
  childSku: string;
  itemName: string;
  productSourceType: void | ProductSourceType;
};
