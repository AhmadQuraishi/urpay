// @flow

import {ScreenContainer} from 'src/v2/features/marketplace/digital/components/ScreenContainer';

import * as React from 'react';
import styles from './styles';

import useController from './useController';
import SearchComponentsListFactory from 'src/v2/features/marketplace/components/SearchComponentsListFactory';
import {MarketplaceListingTemplate} from '../../digital/util/types';

const ProductsCategorySearch = (): React.Node => {
  const {
    screenTitle,
    screenComponents,

    productListConfiguration,
    productListComponentRef,
    endActions,
    sourceScreen,
    maxItemCount,
    productSourceType,

    onCategoryPressed,
    setSelectedBrand,
    searchItemsCount,
    setSearchKeyword,
    goToSort,
    onRefresh,
    onCartButtonPressed,
    onSearchBarPressed,
    onSearchCompleted,
  } = useController();

  return (
    <ScreenContainer
      
      title={screenTitle}
      withBack
      endActions={endActions}
      noBottomSafeArea
      noHorizontalPadding
      contentStyles={styles.container}>
      <SearchComponentsListFactory
        productListConfiguration={productListConfiguration}
        productListComponentRef={productListComponentRef}
        maxItemCount={maxItemCount}
        sourceScreen={sourceScreen}
        screenComponents={screenComponents}
        setSearchKeyword={setSearchKeyword}
        goToSort={goToSort}
        setSelectedCategory={onCategoryPressed}
        setSelectedBrand={setSelectedBrand}
        onCartButtonPressed={onCartButtonPressed}
        onRefresh={onRefresh}
        productSourceType={productSourceType}
        withBrandList
        onSearchCompleted={onSearchCompleted}
        searchItemsCount={searchItemsCount}
        onSearchBarPressed={
          (sourceScreen: any) === MarketplaceListingTemplate.ALL_PHYSICAL
            ? onSearchBarPressed
            : undefined
        }
      />
    </ScreenContainer>
  );
};

export default ProductsCategorySearch;
