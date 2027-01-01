import * as React from 'react';
import View from 'src/v2/components/atoms/view';
import type {SearchComponentsListFactoryProps} from './types';
import {SearchScreenComponent} from 'src/v2/features/marketplace/util/types';
import CategoriesList from 'src/v2/features/marketplace/components/CategoriesList';
import MarketplaceProductsList from 'src/v2/features/marketplace/components/MarketplaceProductsList';
import {useStyle} from 'src/Theme/useStyle';
import style from './styles';
import {useTheme} from 'src/Theme/useTheme';
import FilterTemplate from 'src/v2/features/marketplace/components/searchFilters/components/filterTemplate';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';
import ChipsFilterGroup from 'src/v2/components/molecules/chipsFilterGroup';
import SearchFilterCardSkeleton from 'src/v2/features/marketplace/components/searchFilters/components/searchFilterCardSkeleton';
import SearchBar from 'src/v2/components/molecules/searchBar';
import {ProductSourceType} from 'src/v2/features/marketplace/api/marketplace.types';
import Text from 'src/v2/components/atoms/text';
import useController from './useController';
import {useTranslation} from 'react-i18next';
import Button from 'src/v2/components/atoms/button';
import Sheet from 'src/v2/components/templates/sheets/sheet';

const SearchComponentsListFactory = (
  props: SearchComponentsListFactoryProps
) => {
  const {
    productListComponentRef,
    maxItemCount,
    screenComponents,
    hideCategoriesList,
    hideProductsList,
    categoriesListTitle,
    searchItemsCount,
    productSourceType,
    withBrandList,
    isPhysicalProduct,
    onProductCardPress,
    setSearchKeyword,
    setSelectedCategory,
    setSelectedBrand,
    onSearchCompleted,
    selectedCategory,
  } = props;
  const styles = useStyle(style);
  const {AppStylesV2} = useTheme();
  const {
    handleChipPress,
    handleApplyFilter,
    appliedFilters,
    productListConfiguration,
    filterChips,
    isLoading,
    filterSheetRef,
    filterProps,
    onCloseFilter,
    handleClearFilters,
  } = useController(props);
  const {t} = useTranslation();

  const renderItem = React.useCallback(
    ({item}: {item: SearchScreenComponent}) => {
      switch (item) {
        case SearchScreenComponent.SearchBar:
          return (
            <View>
              <SearchBar onSearchChange={setSearchKeyword} />
              <PageSpace />
            </View>
          );
        case SearchScreenComponent.CategoriesList:
          if (hideCategoriesList) {
            return null;
          }
          return (
            <View style={styles.categoriesList}>
              <CategoriesList
                selectedCategoryId={productListConfiguration?.categoryId}
                selectedBrandId={productListConfiguration?.brandId}
                title={categoriesListTitle}
                onCategoryPressed={setSelectedCategory}
                onBrandPressed={setSelectedBrand}
                productSourceType={productSourceType as ProductSourceType}
                fetchBrandListOnCategorySelection={withBrandList}
              />
            </View>
          );
        case SearchScreenComponent.ProductsList:
          return (
            <>
              {searchItemsCount ? (
                <>
                  <PageSpace size={24} />
                  <View style={styles.resultsHeaderRow}>
                    <Text
                      label={{
                        key: 'neopStore.Vouchers.Label', interpolationMap:{value: searchItemsCount}
                      }}
                      color={AppStylesV2.content_paragraph}
                      textSize="S"
                      weight="regular"
                    />
                    {appliedFilters?.appliedFilters &&
                      appliedFilters?.appliedFilters?.length > 0 && (
                        <Button
                          label={{key: 'ClearFilter.Button'}}
                          onPress={handleClearFilters}
                          appearance="button_small"
                          type="negative_text_state"
                          iconName="Close"
                        />
                      )}
                  </View>
                </>
              ) : (
                <></>
              )}
              <PageSpace size={16} />
              <MarketplaceProductsList
                productsConfiguration={productListConfiguration}
                withPagination
                ref={productListComponentRef}
                onSearchResultsChanged={onSearchCompleted}
                onProductCardPress={onProductCardPress}
              />
            </>
          );

        case SearchScreenComponent.Filters:
          if (
            isLoading ||
            filterChips?.length === 0 ||
            filterChips?.length === undefined
          ) {
            return <SearchFilterCardSkeleton showImage={false} />;
          }
          return (
            <View>
              <ChipsFilterGroup
                chipsList={filterChips}
                allowMultipleSelection
                scrollContentStyle={{gap: 8}}
                onChipPress={handleChipPress}
                initialSelected={appliedFilters?.appliedFilters}
              />
            </View>
          );
      }
    },
    [
      setSearchKeyword,
      hideCategoriesList,
      styles.categoriesList,
      productListConfiguration,
      categoriesListTitle,
      setSelectedCategory,
      setSelectedBrand,
      productSourceType,
      withBrandList,
      searchItemsCount,
      t,
      AppStylesV2.content_paragraph,
      appliedFilters?.appliedFilters,
      handleClearFilters,
      productListComponentRef,
      onSearchCompleted,
      onProductCardPress,
      isLoading,
      filterChips,
      handleChipPress,
    ]
  );
  return (
    <>
         {screenComponents.map((item) => (
        <React.Fragment key={item}>{renderItem({item})}</React.Fragment>
      ))}
      <Sheet
        sheetSize="S"
        ref={filterSheetRef}
        onClose={() => onCloseFilter(false)}>
        <FilterTemplate
          onClose={onCloseFilter}
          onApply={handleApplyFilter}
          initialValue={filterProps?.initialValue}
          templateType={filterProps?.type}
          isPhysicalProduct={isPhysicalProduct}
          selectedCategoryId={productListConfiguration?.mainCategoryId}
        />
      </Sheet>
    </>
  );
};

export default React.memo(SearchComponentsListFactory);
