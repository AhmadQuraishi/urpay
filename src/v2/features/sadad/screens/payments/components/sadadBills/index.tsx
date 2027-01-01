import React, {forwardRef} from 'react';

import CardDetails from 'src/v2/components/organisms/cardDetails';
import {CellType} from 'src/v2/components/organisms/cardDetails/constants';
import AmountInfo from 'src/v2/features/sadad/screens/payments/components/amountInfo';
import {TabRef} from 'src/v2/features/sadad/screens/payments/types';

import {useSadadBillsController} from './useController';

type Props = {};

const SadadBillsList = forwardRef<TabRef, Props>((props, ref) => {
  const {data, dueBills, bulkBills, loading, onPayAll, onAddBill, onPressBill, emptyViewProps} =
    useSadadBillsController(ref);

  return (
    <>
      <AmountInfo
        skeleton={!data?.length && loading}
        amount={dueBills.totalAmount}
        title={{
          key: 'neoC&P.PaymentsMain.Hint2',
          interpolationMap: {value: dueBills.count},
        }}
        onPayAll={onPayAll}
        canPayAll={bulkBills.length > 0}
      />
      <CardDetails
        skeleton={!data.length && loading}
        header={{label: {key: 'neoC&P.PaymentsMain.Section1'}}}
        cellType={CellType.CELL_VIEW}
        data={data}
        onItemPress={onPressBill}
        emptyViewProps={emptyViewProps}
      />
    </>
  );
});

export default React.memo(SadadBillsList);
