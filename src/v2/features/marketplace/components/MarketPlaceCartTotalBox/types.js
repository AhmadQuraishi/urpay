// @flow

import type {DMPCartTotalResponse} from 'src/v2/features/marketplace/api/marketplace.types';

export type MarketPlaceCartTotalBoxProps = {
  cartTotals: DMPCartTotalResponse | null,
  label?: string,
  isLoading?: boolean,
  unavailableItemsCount: ?number | null,
  orderedTotalPrice: ?number | null,
  index?: number | null,
};
