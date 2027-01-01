// @flow

import type {HeaderAction} from 'src/v2/features/marketplace/digital/components/ScreenContainer/types';
import type {
  GetProductListConfig,
  SearchItem,
  DigitalProductPlaceholder,
} from 'src/v2/features/marketplace/api/marketplace.types';
import {SearchScreenComponent} from 'src/v2/features/marketplace/util/types';

export type PromotionalProductsSearchController = {
  endActions: Array<HeaderAction | any>,
  goToSort: () => void,
  onRefresh: () => Promise<void>,
  productListComponentRef: {current: null},
  productListConfiguration: GetProductListConfig,
  setSearchKeyword: (keyword: string) => void,
  setSelectedCategory: ({id: string, name: string}) => void,
  t: any,
  screenTitle: string,
  screenComponents: SearchScreenComponent[],
  onCartButtonPressed: (
    item: SearchItem | DigitalProductPlaceholder | null,
  ) => Promise<void>,
  sourceScreen: string,
  maxItemCount: number | void,
};

export const MARKETPLACE_PROMOTIONAL_SCREEN_COMPONENTS = [
  SearchScreenComponent.SearchBar,
  SearchScreenComponent.Filters,
  SearchScreenComponent.PromotionalProductsList,
];
