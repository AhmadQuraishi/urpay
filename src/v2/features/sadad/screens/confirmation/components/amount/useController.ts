import {useMemo} from 'react';

export type ControllerProps = {
  subtotal: number;
  total: number;
};

export const useBillAmountController = (props: ControllerProps) => {
  const {total, subtotal} = props;

  return useMemo(() => {
    return [
      {
        title: {key: 'neoC&P.AAmCC.Label1'},
        amount: subtotal,
      },
      {
        title: {key: 'neoC&P.AAmCC.Label2'},
        amount: total,
      },
    ];
  }, [subtotal, total]);
};
