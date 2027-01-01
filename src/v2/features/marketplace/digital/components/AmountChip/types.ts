export interface AmountItem {
  productSku: string;
  amount: string;
  oldAmount?: string;
}

export interface AmountChipProps {
  amounts: AmountItem[];
  selectedIndex?: number;
  onAmountPress?: (productSku: string) => void;
}

export interface AmountChipItemProps extends AmountItem {
  selected?: boolean;
  onPress?: (productSku: string) => void;
}
