export interface FilterOption {
  labelKey: string;
  type: 'date' | 'amount' | 'cardType' | 'transactionType' | 'beneficiary' | 'beneficiaryLocal' | 'beneficiaryInternational' | 'beneficiaryWalletInternational';
}

export interface BeneficiaryFilterValue {
  selectedIds: string[];
  displayValue?: string;
}

export interface FilterValue {
  key: string;
  value:
    | DateFilterValue
    | AmountFilterValue
    | CardFilterValue
    | TransactionTypeFilterValue
    | BeneficiaryFilterValue;
  displayValue?: string;
}

export interface DateFilterValue {
  fromDate?: string;
  toDate?: string;
  displayValue?: string;
}

export interface AmountFilterValue {
  min?: number;
  max?: number;
  displayValue?: string;
}

export interface CardFilterValue {
  selectedIds: string[];
  displayValue?: string;
}

export interface TransactionTypeFilterValue {
  selectedIds: string[];
  displayValue?: string;
}

export interface ActiveFilters {
  dateFrom?: string;
  dateTo?: string;
  minAmount?: number;
  maxAmount?: number;
  cardIds?: string[];
  transactionType?: string;
}

export interface FilterSheetProps {
  onConfirm: (value: any, displayValue?: string) => void;
  onCancel: () => void;
}

export interface DateFilterSheetProps extends FilterSheetProps {
  onConfirm: (
    fromDate?: string,
    toDate?: string,
    displayValue?: string
  ) => void;
}

export interface AmountFilterSheetProps extends FilterSheetProps {
  onConfirm: (
    filter: {min: number; max: number},
    displayValue?: string
  ) => void;
}

export interface CardFilterSheetProps extends FilterSheetProps {
  data: Array<{id: string; icon: string; label: string}>;
  onConfirm: (selectedIds: string[], displayValue?: string) => void;
}

export interface TransactionTypeSheetProps extends FilterSheetProps {
  onConfirm: (type: string, displayValue?: string) => void;
}

export interface BeneficiaryFilterSheetProps extends FilterSheetProps {
  data: Array<{id: string; name: string; identifier: string; avatar?: any}>;
  onConfirm: (selectedIds: string[], displayValue?: string) => void;
}
