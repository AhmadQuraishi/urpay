import {useState} from 'react';
import {
  GetProductListConfig,
  MarketplaceProductType,
  ProductListSortBy,
} from 'src/v2/features/marketplace/api/marketplace.types';
import {SearchScreenComponent} from 'src/v2/features/marketplace/util/types';

const useController = () => {
  const [searchKeyword, setSearchKeyword] = useState<string>('');
  const searchConfiguration: GetProductListConfig = {
    keyword: searchKeyword,
    pageSize: 12,
    filterOn: ProductListSortBy.Price,
    sortOrder: 'ASC',
    productType: MarketplaceProductType.Virtual,
  };
  const SearchScreenComponents = [
    SearchScreenComponent.SearchBar,
    SearchScreenComponent.Filters,
    SearchScreenComponent.ProductsList,
  ];

  return {
    SearchScreenComponents,
    searchConfiguration,
    searchKeyword,
    setSearchKeyword,
  };
};

export default useController;
