// @flow

import {ScreenContainer} from 'src/v2/features/marketplace/digital/components/ScreenContainer';

import * as React from 'react';

import styles from './styles';

import useController from './useController';
import SearchComponentsListFactory from '../../components/SearchComponentsListFactory';

const PromotionalProductsSearch = (): React.Node => {
  const {
    screenTitle,
    screenComponents,

    productListConfiguration,
    productListComponentRef,
    endActions,
    sourceScreen,
    maxItemCount,

    setSelectedCategory,
    setSearchKeyword,
    goToSort,
    onRefresh,
    onCartButtonPressed,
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
        onCartButtonPressed={onCartButtonPressed}
        onRefresh={onRefresh}
      />
    </ScreenContainer>
  );
};

export default PromotionalProductsSearch;
