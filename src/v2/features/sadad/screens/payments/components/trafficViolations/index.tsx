import React, {forwardRef} from 'react';

import CardDetails from 'src/v2/components/organisms/cardDetails';
import {CellType} from 'src/v2/components/organisms/cardDetails/constants';
import AmountInfo from 'src/v2/features/sadad/screens/payments/components/amountInfo';
import {TabRef} from 'src/v2/features/sadad/screens/payments/types';

import {useTrafficViolationsController} from './useController';

type Props = {};

const TrafficViolations = forwardRef<TabRef, Props>((props, ref) => {
  const {data, loading, feeDetails, onPayAll, onPayForOthers, onPaySingle} =
    useTrafficViolationsController(ref);

  return (
    <>
      <AmountInfo
        skeleton={!data?.length && loading}
        amount={feeDetails?.TotalAmount || 0}
        title={{
          key: 'neoC&P.PaymentsMain.Hint3',
          interpolationMap: {value: data.length},
        }}
        onPayAll={onPayAll}
        canPayAll={data.length > 0}
      />
      <CardDetails
        skeleton={!data.length && loading}
        cellType={CellType.CELL_VIEW}
        data={data}
        onItemPress={onPaySingle}
        header={{label: {key: 'neoC&P.TraficV.Title1'}}}
        emptyViewProps={{
          iconName: 'InvoiceInfo',
          titleKey: {key: 'neoC&P.EmptVio.Title'},
          subTitleKey: {key: 'neoC&P.EmptVio.Des1'},
          cta: {
            iconName: 'InvoiceV2',
            label: {key: 'PaySomeonesViolation.Button'},
            onPress: onPayForOthers,
          },
        }}
      />
    </>
  );
});

export default React.memo(TrafficViolations);
