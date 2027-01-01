import React from 'react';

import CardDetails from 'src/v2/components/organisms/cardDetails';
import {CellType} from 'src/v2/components/organisms/cardDetails/constants';

import {useBillAmountController} from './useController';
import {ControllerProps} from './useController';

const AmountDetails: React.FC<ControllerProps> = (props) => {
  const data = useBillAmountController(props);

  return (
    <CardDetails
      cellType={CellType.KEY_VAL_CELL_VIEW}
      header={{label: {key: 'neoC&P.AAmCC.Section1'}}}
      data={data}
    />
  );
};

export default AmountDetails;
