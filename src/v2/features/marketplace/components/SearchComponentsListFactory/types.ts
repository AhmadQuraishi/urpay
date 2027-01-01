
import {SearchScreenComponent} from 'src/v2/features/marketplace/util/types';
import type {
  GetProductListConfig,
  SearchItem,
  DigitalProductPlaceholder,
  ProductSourceType,
} from 'src/v2/features/marketplace/api/marketplace.types';
import {ProductCardParams} from 'src/v2/features/marketplace/components/MarketplaceProductsList/types';
import {LabelTranslationType} from 'src/v2/components/atoms/text';
import {CategoryType} from 'src/v2/features/marketplace/components/searchFilters/components/templates/mixed/categories';

export type SearchComponentsListFactoryProps = {
  productListConfiguration?: GetProductListConfig;
  productListComponentRef?: any;
  maxItemCount?: number;
  isPhysicalProduct: boolean | undefined;
  screenComponents: SearchScreenComponent[];
  hideCategoriesList?: boolean;
  hideProductsList?: boolean;
  searchKeyword?: string;
  setSearchKeyword: (keyword: string) => void;
  setSelectedCategory?: (params: {
    id: string;
    name: string;
    image?: string;
  }) => void;
  selectedCategory?: CategoryType;
  setSelectedBrand?: (params: {
    id: string;
    name: string;
    image?: string;
  }) => void;
  goToSort?: () => void;
  onCartButtonPressed?: (
    item: SearchItem | DigitalProductPlaceholder | null
  ) => Promise<void> | void;
  onRefresh?: () => Promise<any>;
  categoriesListTitle?: LabelTranslationType;
  searchItemsCount?: number | null;
  onSearchCompleted?: (params: {total_count: number | null}) => void;
  productSourceType?: ProductSourceType | void;
  withBrandList?: boolean;
  onSearchBarPressed?: () => void;
  onProductCardPress?: (params: ProductCardParams) => void;
};
