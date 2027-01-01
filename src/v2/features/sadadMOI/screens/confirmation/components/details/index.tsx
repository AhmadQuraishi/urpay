import React from 'react';

import CardDetails from 'src/v2/components/organisms/cardDetails';
import {CellType} from 'src/v2/components/organisms/cardDetails/constants';
import {MOI_MODES} from 'src/v2/features/sadadMOI/util';

import {PageSpace} from 'src/components';

import {useMOIConfirmDetailsController} from './useController';
import ViolationsList from '../violations';

const Details: React.FC = () => {
  const {mode, data, amountData, isViolationsList} =
    useMOIConfirmDetailsController();

  return (
    <>
      {mode === MOI_MODES.PAYMENT && (
        <>
          <CardDetails
            cellType={CellType.KEY_VAL_CELL_VIEW}
            header={{label: {key: 'neoC&P.AAmCC.Section1'}}}
            data={amountData}
          />
          <PageSpace />
        </>
      )}
      {isViolationsList ? (
        <ViolationsList />
      ) : (
        <CardDetails
          cellType={CellType.KEY_VAL_CELL_VIEW}
          header={{label: {key: 'neoC&P.AAmCC.Section2'}}}
          data={data}
        />
      )}
    </>
  );
};

export default Details;
