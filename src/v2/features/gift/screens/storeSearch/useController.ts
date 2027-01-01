import {useNavigation} from '@react-navigation/core';
import {useState} from 'react';
import {
  GetProductListConfig,
  MarketplaceProductType,
  ProductListSortBy,
} from 'src/v2/features/marketplace/api/marketplace.types';
import {SearchScreenComponent} from 'src/v2/features/marketplace/util/types';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

const useController = () => {
  const [searchKeyword, setSearchKeyword] = useState<string>('');
  const navigation = useNavigation();
  const searchConfiguration: GetProductListConfig = {
    keyword: searchKeyword,
    pageSize: 12,
    filterOn: ProductListSortBy.BestSeller,
    sortOrder: 'ASC',
    productType: MarketplaceProductType.Configurable,
    isPhysicalProduct: false,
  };
  const SearchScreenComponents = [
    SearchScreenComponent.SearchBar,
    SearchScreenComponent.Filters,
    SearchScreenComponent.ProductsList,
  ];

  const onProductCardPress = (params: any) => {
    navigation.navigate(PrivateRoutes.GIFT.STORE_PRODUCT_DETAILS, params);
  };

  return {
    SearchScreenComponents,
    searchConfiguration,
    searchKeyword,
    setSearchKeyword,
    onProductCardPress,
  };
};

export default useController;
