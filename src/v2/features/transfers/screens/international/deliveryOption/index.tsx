// @ts-nocheck
import React, {useMemo, useCallback} from 'react';
import {View} from 'react-native';
import ScreenWithListView from 'src/v2/components/templates/screens/screenWithListView';
import {useController} from './useController';
import {IScreenHeaderProps} from 'src/v2/components/molecules/screenHeader';
import CellView from 'src/v2/components/molecules/cellView';
import type {IDeliveryOption} from 'src/v2/features/transfers/business/types';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import {CELL_VIEW_TYPE} from 'src/v2/components/molecules/cellView/constants';
import {getDeliveryOptionIcon} from 'src/v2/features/transfers/utils/deliveryOption';

export interface IDeliveryOptionProps {
  selectedCountry?: {countryCode: string};
  selectedDeliveryOption?: string;
  onSelectDeliveryOption: (value: string) => void;
  loading?: boolean;
}

const DeliveryOption: React.FC<IDeliveryOptionProps> = ({
  selectedCountry,
  selectedDeliveryOption,
  onSelectDeliveryOption,
  loading = false,
}) => {
  const style = useStyle(styles);
  const {isLoading, fetchData} = useController({
    selectedCountry,
    selectedDeliveryOption,
    onSelectDeliveryOption,
    loading,
  });

  // Render function for each delivery option item
  const renderItem = useCallback(
    (item: IDeliveryOption) => {
      const itemValue = item.value; // Capture value to avoid closure issues

      return (
        <CellView
          id={itemValue}
          analyticsLabel={itemValue}
          item={item}
          onPress={() => {
            onSelectDeliveryOption(itemValue);
          }}
          title={item.label}
          avatar={{
            iconName: getDeliveryOptionIcon(itemValue),
            size: 'small',
            backgroundColor: style.cellViewIconBackground.backgroundColor,
            disabled: true,
          }}
        />
      );
    },
    [onSelectDeliveryOption, style.cellViewIconBackground.backgroundColor]
  );

  // Header props
  const headerProps: IScreenHeaderProps = useMemo(
    () => ({
      closeIndicator: 'BOTH',
      headerLabel: {key: 'neop.BenifType.Title1'},
      subTitleLabel: {key: 'neop.BenifType.Des1'},
    }),
    []
  );

  // Item separator for spacing between items
  const itemSeparatorView = useMemo(() => <PageSpace />, []);

  // Idle view for loading state
  const idleView = useMemo(() => (isLoading ? null : undefined), [isLoading]);

  return (
    <ScreenWithListView<IDeliveryOption>
      headerProps={headerProps}
      fetchData={fetchData}
      renderItem={renderItem}
      itemSeparatorView={itemSeparatorView}
      refreshable={false}
      isIdel={isLoading}
      emptyViewProps={{
        subTitleKey: {key: 'neopRemitt.deliveryOptions.EmptyMessage'},
      }}
      errorViewProps={{
        subTitleLabel: {key: 'neopRemitt.deliveryOptions.ErrorMessage'},
      }}
    />
  );
};

export default React.memo(DeliveryOption);
