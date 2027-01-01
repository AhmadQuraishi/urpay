import React from 'react';
import ScreenWithSectionList from 'src/v2/components/templates/screens/screenWithSectionList';
import {useCountrySelection} from './useCountrySelection';
import {ICountrySelectionBaseProps} from './types';

export interface IScreenWithCountriesProps extends ICountrySelectionBaseProps {}

const emptyViewProps = {
    iconName: 'emptysearch',
    titleKey: { key: 'neopTransactions.Result.Title' },
    subTitleKey: { key: 'neopTransactions.Result.Description' },
}

function ScreenWithCountries({
  title = {key: 'neoC&P.CountrySelect.Title1'},
  subtitle = {key: 'neoC&P.CountrySelect.Des1'},
  countries,
  withSearch = true,
  onCountrySelect,
  searchPlaceholder = 'neoC&P.CountrySelect.Placeholder1',
}: IScreenWithCountriesProps) {
  const {
    fetchData,
    groupingFunction,
    renderItem,
    keyExtractor,
    viewStyle,
    version,
  } = useCountrySelection(countries, onCountrySelect);

  return (
    <ScreenWithSectionList<any>
      headerProps={{
        headerLabel: title,
        subTitleLabel: subtitle,
        closeIndicator: 'POP',
      }}
      searchProps={
        withSearch
          ? {
              placeholderKey: searchPlaceholder,
            }
          : undefined
      }
      fetchData={fetchData}
      groupingFunction={groupingFunction}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      skeletonNumber={0}
      version={version}
      emptyViewProps={emptyViewProps}
      sectionListStyle={{contentContainerStyle: viewStyle.sectionListContent}}
    />
  );
}

export default React.memo(ScreenWithCountries);
