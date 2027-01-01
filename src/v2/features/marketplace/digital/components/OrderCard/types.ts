import {DigitalOrderHistory} from 'src/v2/features/marketplace/api/marketplace.types';
import {OrderStatusTypes} from 'src/v2/features/marketplace/components/OrderStatus/types';

export type OrderCardProps = {
  order: DigitalOrderHistory;
  loading?: boolean;
};
export type OrderType = {
  increment_id: number;
  created_at: string;
  grand_total: number;
  items: OrderItemType[];
  total_item_count: number;
  is_gift: boolean;
};
export type OrderItemType = {
  shipment_status: Pick<OrderStatusTypes, 'shipmentStatuses'>;
  product_image: string;
};
