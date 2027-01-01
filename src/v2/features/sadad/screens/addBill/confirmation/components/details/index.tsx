import React from 'react';

import {PageSpace} from 'src/v2/components/molecules/pageSpace';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import {CellType} from 'src/v2/components/organisms/cardDetails/constants';
import BillCard from 'src/v2/features/sadad/components/billCard';
import {BILL_TYPES} from 'src/v2/features/sadad/util';

import {useBillDetailsController} from './useController';

const Details: React.FC = () => {
  const {bill, provider, amountData} = useBillDetailsController();
  const {typeOfPayment = BILL_TYPES.POSTPAID} = bill || {};

  return (
    <>
      {typeOfPayment === BILL_TYPES.POSTPAID && (
        <>
          <CardDetails
            cellType={CellType.KEY_VAL_CELL_VIEW}
            header={{label: {key: 'neoC&P.AAmCC.Section1'}}}
            data={amountData}
          />
          <PageSpace />
        </>
      )}
      <BillCard
        bill={bill}
        header={{label: {key: 'neoC&P.AAmCC.Section2'}}}
        withEdit
      />
    </>
  );
};

export default Details;
