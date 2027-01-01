import React, {memo} from 'react';

import CardDetails, {
  CardDetailsProps,
} from 'src/v2/components/organisms/cardDetails';
import {CellType} from 'src/v2/components/organisms/cardDetails/constants';

import {ControllerProps, useSadadBillCardController} from './useController';

type Props = ControllerProps & {
  header?: CardDetailsProps['header'];
};

const BillCard: React.FC<Props> = (props) => {
  const {header, ...rest} = props;
  const {data} = useSadadBillCardController(rest);

  return (
    <CardDetails
      header={header}
      cellType={CellType.KEY_VAL_CELL_VIEW}
      data={data}
    />
  );
};

export default memo(BillCard);
