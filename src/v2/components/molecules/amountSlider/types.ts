export const HANDLE_SIZE = 26 as const;
export const SLIDER_WIDTH_FACTOR = 10 as const;

export interface AmountFilter {
  min: number;
  max: number;
  startTransitionValue?: number;
  endTransitionValue?: number;
}

export interface AmountSliderProps {
  minAmount?: number;
  maxAmount: number;
  onAmountChanged?: (
    filter: AmountFilter & {
      endTransitionValue: number;
      startTransitionValue: number;
    }
  ) => void;
  onSliderLayout?: () => void;
  initialFilter?: AmountFilter;
}

export interface AmountSliderRef {
  updateFilter: (newFilter: AmountFilter) => void;
  getCurrentFilter: () => AmountFilter;
}

export interface SliderHandleProps {
  onHandleMoved: (transitionAmount: number) => void;
  onHandleReleased: () => void;
}

export interface SliderTextProps {
  amount: number;
  side: 'start' | 'end';
  wrapperStyle?: import('react-native').ViewStyle;
  currency?: string;
  amountSize?: number;
  currencySize?: number;
}
