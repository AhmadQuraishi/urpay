// @flow

import type {
  DigitalCartProduct,
  DigitalProductPlaceholder,
} from 'src/v2/features/marketplace/api/marketplace.types';

export type EGiftBannerProps = {
  placeholder?: boolean,
  cartItems: DigitalCartProduct[] | DigitalProductPlaceholder[] | void,
  cartTotal?: number,
};
