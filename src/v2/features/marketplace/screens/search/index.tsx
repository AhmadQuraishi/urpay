import * as React from 'react';

import styles from './styles';

import useController from './useController';
import SearchComponentsListFactory from 'src/v2/features/marketplace/components/SearchComponentsListFactory';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import useHeaderActions from 'src/v2/features/marketplace/hooks/useHeaderActions';
const ProductsSearch = () => {
  const {
    screenTitle,
    screenComponents,
    productListComponentRef,
    searchItemsCount,
    isLoading,
    BASE_SEARCH_CONFIGURATION,
    searchKeyword,
    onRefresh,
    onCategorySelected,
    onSearchCompleted,
    setSearchKeyword,
    categoryInfo,
  } = useController();
  const {rightActions} = useHeaderActions(['orderHistory', 'wishlist', 'cart']);

  return (
    <ScreenWithScroll
      headerProps={{
        headerLabel: {
          key: screenTitle
        },
        closeIndicator: 'POP',
        rightActions,
      }}
      onRefresh={onRefresh}
      isRefresh={isLoading}
      style={styles.container}>
      <SearchComponentsListFactory
        productListConfiguration={BASE_SEARCH_CONFIGURATION}
        productListComponentRef={productListComponentRef}
        screenComponents={screenComponents}
        selectedCategory={categoryInfo}
        isPhysicalProduct={
          categoryInfo?.isVirtual !== undefined
            ? !categoryInfo?.isVirtual
            : undefined
        }
        searchKeyword={searchKeyword}
        setSearchKeyword={setSearchKeyword}
        setSelectedCategory={onCategorySelected}
        categoriesListTitle={{key: 'UrpayStore.Search.Section'}}
        hideCategoriesList={false}
        hideProductsList={false}
        onSearchCompleted={onSearchCompleted}
        searchItemsCount={searchItemsCount}
      />
    </ScreenWithScroll>
  );
};

export default ProductsSearch;
