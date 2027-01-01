// @flow

import type {HeaderAction} from 'src/v2/features/marketplace/digital/components/ScreenContainer/types';
import type {
  GetProductListConfig,
  SearchItem,
  DigitalProductPlaceholder,
  ProductSourceType,
} from 'src/v2/features/marketplace/api/marketplace.types';
import {SearchScreenComponent} from 'src/v2/features/marketplace/util/types';

export type ProductsCategorySearchController = {
  endActions: Array<HeaderAction | any>,
  goToSort: () => void,
  onRefresh: () => Promise<void>,
  productListComponentRef: {current: null},
  productListConfiguration: GetProductListConfig,
  setSearchKeyword: (keyword: string) => void,
  onCategoryPressed: ({id: string, name: string, image?: string}) => void,
  t: any,
  screenTitle: string,
  screenComponents: SearchScreenComponent[],
  onCartButtonPressed: (
    item: SearchItem | DigitalProductPlaceholder | null
  ) => Promise<void>,
  sourceScreen: string,
  maxItemCount: number | void,
  productSourceType?: ProductSourceType | void,
  setSelectedBrand: ({id: string, name: string, image?: string}) => void,
  onSearchBarPressed: () => void,
  searchItemsCount: number | null,
  onSearchCompleted: ({total_count: number | null}) => void,
};

export const CATEGORY_SEARCH_SCREEN_COMPONENTS = [
  SearchScreenComponent.SearchBar,
  SearchScreenComponent.CategoriesList,
  SearchScreenComponent.Filters,
  SearchScreenComponent.ProductsList,
];
