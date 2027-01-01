import React, {useMemo} from 'react';
import type {ApplicationItem} from '../../api/types';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import {CellType} from 'src/v2/components/organisms/cardDetails/constants';
import type {IKeyValViewProps} from 'src/v2/components/molecules/KeyValCellView';

type Props = {
  fields?: ApplicationItem | null;
};

const Details: React.FC<Props> = ({fields}) => {
  const offer = (fields as any)?.offer || {};
  const {
    vatAmount,
    managementFeesAmount,
    totalFinanceAmount,
    profitAmount,
    collectedAmount,
    apr,
    depositedAmount,
  } = offer || {};

  const data = useMemo<IKeyValViewProps[]>(
    () => [
      {
        id: 'collected',
        title: {key: 'Emkan.DetAvS.Label9'},
        amount: collectedAmount || 0,
      },
      {
        id: 'offerType',
        title: {key: 'Emkan.DetAvS.Label10'},
        subtitle: {key: 'Emkan.DetAvS.Label12'},
      },
      {
        id: 'managementFees',
        title: {key: 'Emkan.DetAvS.Label1'},
        amount: managementFeesAmount || 0,
      },
      {
        id: 'totalFinance',
        title: {key: 'Emkan.DetAvS.Label8'},
        amount: totalFinanceAmount || 0,
      },
      {
        id: 'apr',
        title: {key: 'Emkan.DetAvS.Label2'},
        subtitle: `${String(apr || 0)}%`,
      },
      {
        id: 'profit',
        title: {key: 'Emkan.DetAvS.Label6'},
        amount: profitAmount || 0,
      },
      {
        id: 'vat',
        title: {key: 'Emkan.DetAvS.Label5'},
        amount: vatAmount || 0,
      },
      {
        id: 'total',
        title: {key: 'Emkan.DetAvS.Label7'},
        amount: depositedAmount || 0,
      },
    ],
    [
      vatAmount,
      managementFeesAmount,
      totalFinanceAmount,
      profitAmount,
      collectedAmount,
      apr,
      depositedAmount,
    ]
  );

  return <CardDetails cellType={CellType.KEY_VAL_CELL_VIEW} data={data} />;
};

export default React.memo(Details);
