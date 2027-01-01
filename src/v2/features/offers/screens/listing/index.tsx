import React, { useCallback, useMemo } from 'react';
import { useStyle } from 'src/Theme/useStyle';
import { ScrollView } from 'react-native';
import ScreenWithListView from 'src/v2/components/templates/screens/screenWithListView';
import Button from 'src/v2/components/atoms/button';
import View from 'src/v2/components/atoms/view';
import OfferCard from '../../components/offerCard';
import FilterSheet from '../../components/filterSheet';
import useController from './useController';
import getStyles from './styles';
import { IChoiceChipProps } from 'src/v2/components/organisms/choiceBar';
import { BUTTON_TYPES } from 'src/v2/components/atoms/button/constants';
import { Offer } from '../../types';
import { useTheme } from 'src/Theme/useTheme';
import { pad } from 'lodash';

const OffersListing = () => {
  const styles = useStyle(getStyles);
  const {AppStylesV2} = useTheme();
  const {
    fetchDataForListView,
    chipsList,
    categoriesLoading,
    showFilterSheet,
    sortOption,
    filterOption,
    hasFiltersApplied,
    version,
    handleFilterPress,
    handleApplyFilter,
    handleOfferPress,
    setShowFilterSheet,
    goBack,
  } = useController();

  const renderFilterButton = useCallback(() => {
    return (
      <View style={styles.filterButtonContainer}>
        <Button
          iconName="offersv2_filterbtn"
          onPress={handleFilterPress}
          type={BUTTON_TYPES.ICON_BUTTON}
          appearance="button_small"
          iconFill={AppStylesV2.content_action}
        />
        {hasFiltersApplied && (
          <View style={styles.filterBadge}>
            <View style={styles.filterBadgeInner} />
          </View>
        )}
      </View>
    );
  }, [hasFiltersApplied, handleFilterPress]);

  // Render function for ScreenListView
  const renderOfferItem = useCallback((item: Offer, index: number) => (
    <OfferCard offer={item} onPress={() => handleOfferPress(item)} />
  ), [handleOfferPress]);

  // Memoize contentStyle separately
  const chipContentStyle = useMemo(() => ({ gap: 8, paddingHorizontal: 16 }), []);


  // Memoize filter props to prevent re-renders
  const filterPropsConfig = useMemo(() => ({
    chipsList: chipsList as IChoiceChipProps<object>[],
    skeleton: categoriesLoading,
    contentStyle: styles.categoryContainer

  }), [chipsList, chipContentStyle, categoriesLoading]);

  const handleFilterSheetClose = useCallback(() => setShowFilterSheet(false), []);

  return (
    <>
      <ScreenWithListView<Offer>
        headerProps={{
          headerLabel: { key: 'neopOffers.All.Title' },
          closeIndicator: 'POP',
          onDismiss: goBack,
          rightComponent: renderFilterButton(),
        }}
        filterProps={filterPropsConfig}
        fetchData={fetchDataForListView}
        renderItem={renderOfferItem}
        emptyViewProps={{
          iconName: 'offersv2_percentagezigzag',
          titleKey: { key: 'neopOffers.Empty.Title1' },
          subTitleKey: { key: 'neopOffers.Empty.Description' },
        }}
        refreshable={true}
        skeletonNumber={20}
        version={version}
      />

      <FilterSheet
        visible={showFilterSheet}
        onClose={handleFilterSheetClose}
        onApply={handleApplyFilter}
        initialSort={sortOption}
        initialFilter={filterOption}
      />
    </>
  );
};

export default OffersListing;
