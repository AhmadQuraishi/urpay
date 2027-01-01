import {SortT} from 'src/v2/features/sadad/util';
import {createContext, useContext} from 'react';

type IPaymentsContext = {
  search: string;
  sort?: SortT;
  filters: string[];
  onApplyFilters: (s: SortT | undefined, f: string[]) => void;
};

export const PaymentsContext = createContext<IPaymentsContext>({
  search: '',
  onApplyFilters: () => undefined,
  sort: undefined,
  filters: [],
});

export const usePaymentsContext = () => useContext(PaymentsContext);
