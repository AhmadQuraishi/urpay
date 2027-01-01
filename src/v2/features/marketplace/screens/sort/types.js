// @flow
import type {AmountFilter} from 'src/v2/features/marketplace/components/AmountSlider/types';
import type {
  BottomAction,
  HeaderAction,
} from 'src/v2/features/marketplace/digital/components/ScreenContainer/types';

export type SearchSortController = {
  primaryButton: BottomAction,
  secondaryButton: BottomAction,
  endActions: HeaderAction[],
  selectedItem?: string | void,
  setSelectedItem: (selectedItem: 'ASC' | 'DESC') => void,
  options: {
    label: string,
    value: string,
  }[],
  amountSliderRef: any,
  onAmountChanged: (filter: AmountFilter) => void,
  onSliderLayout: () => void,
  priceRange?: {
    min?: number | null,
    max?: number | null,
  },
};

export const MAX_PRICE_RANGE = 5000;
