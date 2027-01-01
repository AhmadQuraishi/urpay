import {HeaderAction} from 'src/v2/features/marketplace/digital/components/ScreenContainer/types';
import {GetProductListConfig} from 'src/v2/features/marketplace/api/marketplace.types';
import {SearchScreenComponent} from 'src/v2/features/marketplace/util/types';

export type ProductSearchController = {
  endActions: Array<HeaderAction | any>;
  onRefresh: () => Promise<void>;
  productListComponentRef: {current: null};
  productListConfiguration?: GetProductListConfig;
  setSearchKeyword: (keyword: string) => void;
  onCategorySelected: (params: {id: string; name: string}) => void;
  t: any;
  screenTitle: string;
  screenComponents: SearchScreenComponent[];
  sourceScreen: string;
  searchItemsCount: number | null;
  onSearchCompleted: ({total_count}: {total_count: number | null}) => void;
  hideCategoriesList: boolean;
  hideProductsList: boolean;
};

export const SEARCH_SCREEN_COMPONENTS = [
  SearchScreenComponent.SearchBar,
  // SearchScreenComponent.CategoriesList,
  SearchScreenComponent.Filters,
  SearchScreenComponent.ProductsList,
];
