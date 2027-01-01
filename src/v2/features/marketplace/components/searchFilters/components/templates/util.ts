import {RadioOption} from 'src/v2/components/organisms/radioGroup';
import {ProductListSortBy} from 'src/v2/features/marketplace/api/marketplace.types';

export const SORT_BY_OPTIONS: RadioOption[] = [
  {label: {key: 'neopStore.Sort.Option1'}, value: ProductListSortBy.BestSeller},
  {
    label: {key: 'neopStore.Sort.Option2'},
    value: ProductListSortBy.NewArrivals,
  },
];

export const PRICE_OPTIONS: RadioOption[] = [
  {label: {key: 'neopStore.PriceSo.Option1'}, value: 'ASC'},
  {label: {key: 'neopStore.PriceSo.Option2'}, value: 'DESC'},
];
