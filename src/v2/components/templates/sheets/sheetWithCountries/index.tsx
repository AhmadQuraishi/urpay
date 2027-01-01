import React, {forwardRef} from 'react';
import {BottomSheetRef} from 'src/v2/components/organisms/bottomSheet';
import SheetWithSectionList from 'src/v2/components/templates/sheets/sheetWithSectionList';
import {useCountrySelection} from 'src/v2/components/templates/screens/screenWithCountries/useCountrySelection';
import {ICountrySelectionBaseProps} from 'src/v2/components/templates/screens/screenWithCountries/types';

export interface ISheetWithCountriesProps extends ICountrySelectionBaseProps {
  onClose: () => void;
}

const SheetWithCountries = forwardRef<BottomSheetRef, ISheetWithCountriesProps>(
  (
    {
      title = {key: 'neoC&P.CountrySelect.Title1'},
      subtitle = {key: 'neoC&P.CountrySelect.Des1'},
      countries,
      withSearch = true,
      onClose,
      onCountrySelect,
      searchPlaceholder = 'neoC&P.CountrySelect.Placeholder1',
    },
    ref
  ) => {
    const {
      fetchData,
      groupingFunction,
      renderItem,
      keyExtractor,
      viewStyle,
      version,
    } = useCountrySelection(countries, onCountrySelect, onClose);

    return (
      <SheetWithSectionList<any>
        ref={ref}
        onClose={onClose}
        withDragHandle={true}
        headerProps={{headerLabel: title, subTitleLabel: subtitle}}
        searchProps={
          withSearch
            ? {
                placeholderKey: searchPlaceholder,
                contentStyle: viewStyle.searchBarContent,
              }
            : undefined
        }
        fetchData={fetchData}
        groupingFunction={groupingFunction}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        skeletonNumber={0}
        version={version}
        sectionListStyle={{contentContainerStyle: viewStyle.sectionListContent}}
      />
    );
  }
);

export default React.memo(SheetWithCountries);
