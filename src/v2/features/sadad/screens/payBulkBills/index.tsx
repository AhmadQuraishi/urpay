import React from 'react';
import {NativeStackScreenProps} from '@react-navigation/native-stack';

import CardDetails from 'src/v2/components/organisms/cardDetails';
import {CellType} from 'src/v2/components/organisms/cardDetails/constants';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import {SadadBillsStackParamList} from 'src/v2/features/sadad/routes/types';

import {useBulkBillsController} from './useController';

type Props = NativeStackScreenProps<
  SadadBillsStackParamList,
  'SadadPayBulkBills'
>;

const SadadPayBulkBills: React.FC<Props> = () => {
  const {
    totalAmount,
    selected,
    data,
    detailsRef,
    isBottomDisabled,
    setSearch,
    onSetSelected,
    onConfirm,
    emptyViewProps
  } = useBulkBillsController();

  return (
    <ScreenWithScroll
      enableKeyboardAvoidance
      headerProps={{
        headerLabel: {key: 'neoC&p.PayBill.Title1'},
        subTitleLabel: {key: 'neoC&p.PayBill.Des1'},
        closeIndicator: 'BOTH',
      }}
      searchProps={{
        placeholderKey: 'SearchFor.Placeholder',
        onSearchChange: setSearch,
      }}
      footerProps={{
        primaryButton: {
          label: {
            key: 'PayNBills.Button',
            interpolationMap: {value: selected.length},
          },
          onPress: onConfirm,
          amount: {value: totalAmount},
          disabled: isBottomDisabled,
        },
      }}>
      <CardDetails
        header={{
          label: {key: 'neoC&P.PaymentsMain.Section1'},
        }}
        onSelectionChange={onSetSelected}
        ref={detailsRef}
        withCheckBox
        withSelectAll
        data={data}
        cellType={CellType.CELL_VIEW}
        emptyViewProps={emptyViewProps}
      />
    </ScreenWithScroll>
  );
};

export default SadadPayBulkBills;
