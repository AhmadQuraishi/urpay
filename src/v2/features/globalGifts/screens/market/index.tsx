import React, {useCallback, useMemo} from 'react';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import {useThemeBackground} from 'src/Theme/useThemeBackground';
import ScreenWithListView from 'src/v2/components/templates/screens/screenWithListView';
import Text from 'src/v2/components/atoms/text';
import View from 'src/v2/components/atoms/view';
import Icon from 'src/v2/components/atoms/media/icon';
import Loader from 'src/v2/components/atoms/loader';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import FeaturedProductCard, {
  IFeaturedProduct,
} from 'src/v2/features/globalGifts/components/FeaturedProductCard';
import PriceFilterSheet from 'src/v2/features/globalGifts/components/PriceFilterSheet';
import FeaturedProductCardSkeleton from 'src/v2/features/globalGifts/components/FeaturedProductCardSkeleton';
import useController from './controller';
import styles from './styles';

const Market: React.FC = () => {
  const viewStyle = useStyle(styles);
  const {AppStylesV2} = useTheme();
  const themeBackground = useThemeBackground();
  const {
    headerLabel,
    categoryChips,
    isLoadingCategories,
    fetchData,
    goToProductDetails,
    navigateToFilters,
    priceFilterSheetRef,
    priceFilter,
    itemsFoundCount,
    isSearching,
    isLoadingProducts,
    applyPriceFilter,
    clearPriceFilter,
    emptyViewProps,
    SKELETON_ITEMS
  } = useController();

  const renderItem = useCallback(
    (item: IFeaturedProduct) => {
      return <FeaturedProductCard product={item} onPress={goToProductDetails} />;
    },
    [goToProductDetails]
  );

  const headerView = useMemo(
    () => (
      <View style={viewStyle.headerView}>
        {(isSearching || priceFilter) && itemsFoundCount ? (
          <View style={viewStyle.itemsFoundRow}>
            <Text
              label={{
                key: 'neopStore.Vouchers.Label',
                interpolationMap: {value: itemsFoundCount},
              }}
              textSize="S"
              weight="medium"
            />
            {priceFilter && (
              <TouchableOpacity
                style={viewStyle.clearFilterButton}
                onPress={clearPriceFilter}>
                <Icon
                  name="Close"
                  width={16}
                  height={16}
                  fill={AppStylesV2.cherry_Red}
                />
                <Text
                  label={{key: 'ClearFilter.Button'}}
                  textSize="S"
                  weight="medium"
                  color={AppStylesV2.cherry_Red}
                />
              </TouchableOpacity>
            )}
          </View>
        ) : null}
        <Text
          label={{key: 'neopGlobalGifts.Market.Section'}}
          textSize="XL"
          weight="medium"
          style={viewStyle.sectionTitle}
        />
        {isLoadingProducts && (
          <View style={viewStyle.skeletonGrid}>
            {SKELETON_ITEMS.map((id) => (
              <View key={id} style={viewStyle.skeletonItem}>
                <FeaturedProductCardSkeleton />
              </View>
            ))}
          </View>
        )}
      </View>
    ),
    [viewStyle, priceFilter, itemsFoundCount, isSearching, isLoadingProducts, clearPriceFilter, AppStylesV2.cherry_Red]
  );

  const headerProps = useMemo(
    () => ({
      type: 'action' as const,
      closeIndicator: 'POP' as const,
      headerLabel,
      headerColor: AppStylesV2.content_inverted,
    }),
    [headerLabel, AppStylesV2.content_inverted]
  );

  const backgroundProps = useMemo(
    () => ({
      lottieProps: {
        name: themeBackground,
        withGradient: true,
      },
      gradientProps: {
        colors: [
          AppStylesV2.primary,
          AppStylesV2.primary_100,
          AppStylesV2.background_default,
        ],
        locations: [0, 0.2, 0.32],
        start: {x: 0.5, y: 0},
        end: {x: 0.5, y: 1},
      },
    }),
    [themeBackground, AppStylesV2.primary, AppStylesV2.primary_100, AppStylesV2.background_default]
  );

  const searchProps = useMemo(
    () => ({
      placeholderKey: 'neopGlobalGifts.Market.Placeholder',
      rightIcon: {},
      onRightIcon: navigateToFilters,
    }),
    [navigateToFilters]
  );

  const filterProps = useMemo(
    () => (categoryChips.length ? {chipsList: categoryChips} : undefined),
    [categoryChips]
  );

  const idleView = useMemo(
    () => (
      <View style={viewStyle.loader}>
        <Loader size="large" />
      </View>
    ),
    [viewStyle]
  );

   const skeletonView = useMemo(() => <FeaturedProductCardSkeleton />, []);


  return (
    <>
      <ScreenWithListView<IFeaturedProduct>
        headerProps={headerProps}
        backgroundProps={backgroundProps}
        searchProps={searchProps}
        filterProps={filterProps}
        headerView={headerView}
        fetchData={fetchData}
        idle={isLoadingCategories}
        idleView={idleView}
        skeletonNumber={6}
        skeletonView={skeletonView}
        renderItem={renderItem}
        numberOfColumns={2}
        refreshable={false}
        version={JSON.stringify(priceFilter)}
        emptyViewProps={emptyViewProps}
      />
      <PriceFilterSheet
        ref={priceFilterSheetRef}
        initialValue={priceFilter}
        onApply={applyPriceFilter}
      />
    </>
  );
};

export default React.memo(Market);
