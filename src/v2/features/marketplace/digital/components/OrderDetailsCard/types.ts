//@flow

import type {ProductMediaGalleryEntry} from 'src/v2/features/marketplace/api/marketplace.types';

export type OrderDetailsCardProps = {
  orderDetails: OrderDetailsType,
  disabled?: boolean,
  selected?: boolean,
  onActionPress?: () => void,
  actionType: 'reorder' | 'multiSelection' | 'refunded' | 'none',
  incrementId?: string | number,
};
export type OrderDetailsType = {
  placeholder: boolean,
  image_url: string,
  name: string,
  original_price: number,
  media_gallery_entries?: ProductMediaGalleryEntry[],
};
