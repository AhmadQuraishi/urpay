// @ts-nocheck
import React, {useMemo, useCallback} from 'react';
import ScreenWithSectionList from 'src/v2/components/templates/screens/screenWithSectionList';
import {useController} from './useController';
import {IScreenHeaderProps} from 'src/v2/components/molecules/screenHeader';
import {Section} from 'src/v2/components/organisms/screenSectionList';
import CellView from 'src/v2/components/molecules/cellView';
import SectionHeader from 'src/v2/components/molecules/sectionHeader';
import type {ICountry} from 'src/v2/features/transfers/business/types';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import Header from 'src/v2/components/atoms/header';

export interface ICountryProps {
  selectedCountry?: {countryCode: string};
  onSelectCountry: (country: {countryCode: string}) => void;
  loading?: boolean;
}

const Country: React.FC<ICountryProps> = ({
  selectedCountry,
  onSelectCountry,
  loading = false,
}) => {
  const style = useStyle(styles);
  const {countries, isLoading, fetchData, groupingFunction} = useController({
    selectedCountry,
    onSelectCountry,
    loading,
  });

  // Render function for each country item
  const renderItem = useCallback(
    (item: ICountry, index: number, section: Section<ICountry>) => {
      const countryName =
        item.countryNameEn || item.countryName || item.countryCode;
      const countryCode = item.countryCode; // Capture code to avoid closure issues

      return (
        <CellView
          id={countryCode}
          noBorderRadius={true}
          item={item}
          onPress={() => {
            onSelectCountry(item);
          }}
          title={countryName}
          analyticsLabel={countryCode}
          flag={{
            countryIsoCode: countryCode,
            type: 'flat',
            size: 32,
          }}
        />
      );
    },
    [onSelectCountry]
  );

  // Render section header
  const renderSectionHeader = useCallback(
    (section: Section<ICountry>) => {
      return <Header label={section.title} headerStyle="SECTION_LIST" />;
    },
    [style.sectionHeader]
  );

  // Header props
  const headerProps: IScreenHeaderProps = useMemo(
    () => ({
      closeIndicator: 'BOTH',
      headerLabel: {key: 'neop.BenifCount.Title1'},
      subTitleLabel: {key: 'neop.BenifCount.Des1'},
    }),
    []
  );

  // Search props
  const searchProps = useMemo(
    () => ({
      placeholderKey: 'neop.BenifCount.Placeholder',
    }),
    []
  );

  // Idle view for loading state
  const idleView = useMemo(() => (isLoading ? null : undefined), [isLoading]);

  return (
    <ScreenWithSectionList<ICountry>
      headerProps={headerProps}
      searchProps={searchProps}
      fetchData={fetchData}
      renderItem={renderItem}
      renderSectionHeader={renderSectionHeader}
      groupingFunction={groupingFunction}
      refreshable={false}
      isIdel={isLoading}
      emptyViewProps={{
        iconName: 'emptysearch',
        titleKey: {key: 'neopRemitt.countries.EmptyMessage'},
        subTitleKey: {key: 'neopRemitt.countries.Description'},
      }}
      errorViewProps={{
        subTitleLabel: {key: 'neopRemitt.countries.ErrorMessage'},
      }}
    />
  );
};

export default React.memo(Country);
