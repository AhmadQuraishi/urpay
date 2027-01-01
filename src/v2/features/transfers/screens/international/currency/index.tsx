// @ts-nocheck
import React, {useMemo, useCallback} from 'react';
import ScreenWithListView from 'src/v2/components/templates/screens/screenWithListView';
import {useController} from './useController';
import {IScreenHeaderProps} from 'src/v2/components/molecules/screenHeader';
import CellView from 'src/v2/components/molecules/cellView';
import type {ICurrency} from 'src/v2/features/transfers/business/types';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';

export interface ICurrencyProps {
  selectedCountry?: {countryCode: string};
  selectedDeliveryOption?: string;
  selectedCurrency?: {currencyIso3Code: string};
  onSelectCurrency: (currency: {currencyIso3Code: string}) => void;
  loading?: boolean;
}

const Currency: React.FC<ICurrencyProps> = ({
  selectedCountry,
  selectedDeliveryOption,
  selectedCurrency,
  onSelectCurrency,
  loading = false,
}) => {
  const {isLoading, fetchData} = useController({
    selectedCountry,
    selectedDeliveryOption,
    selectedCurrency,
    onSelectCurrency,
    loading,
  });

  // Render function for each currency item
  const renderItem = useCallback(
    (item: ICurrency) => {
      const currencyCode = item.currencyIso3Code; // Capture code to avoid closure issues
      const currencyName = item.currencyName || currencyCode;

      return (
        <CellView
          id={currencyCode}
          analyticsLabel={currencyCode}
          item={item}
          onPress={() => {
            onSelectCurrency({currencyIso3Code: currencyCode});
          }}
          title={currencyName}
        />
      );
    },
    [onSelectCurrency]
  );

  // Header props
  const headerProps: IScreenHeaderProps = useMemo(
    () => ({
      closeIndicator: 'BOTH',
      headerLabel: {key: 'neop.BeniCurrency.Title1'},
      subTitleLabel: {key: 'neop.BeniCurrency.Des1'},
    }),
    []
  );

  // Item separator for spacing between items
  const itemSeparatorView = useMemo(() => <PageSpace />, []);

  // Idle view for loading state
  const idleView = useMemo(() => (isLoading ? null : undefined), [isLoading]);

  return (
    <ScreenWithListView<ICurrency>
      headerProps={headerProps}
      fetchData={fetchData}
      renderItem={renderItem}
      itemSeparatorView={itemSeparatorView}
      refreshable={false}
      isIdel={isLoading}
      emptyViewProps={{
        subTitleKey: {key: 'neopRemitt.currencies.EmptyMessage'},
      }}
      errorViewProps={{
        subTitleLabel: {key: 'neopRemitt.currencies.ErrorMessage'},
      }}
    />
  );
};

export default React.memo(Currency);
