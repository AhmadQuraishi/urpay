// @flow

export const HANDLE_SIZE = 28;
export const SLIDER_WIDTH_FACTOR = 10;
export type AmountSliderProps = {
  minAmount: number,
  maxAmount: number,
  onAmountChanged?: (filter: AmountFilter) => void,
  onSliderLayout?: () => void,
};

export type AmountFilter = {
  min: number,
  max: number,
  startTransitionValue: number,
  endTransitionValue: number,
};
