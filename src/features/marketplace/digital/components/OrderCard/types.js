// @flow
export type OrderCardProps = {
  order: OrderType,
  onOrderSelected?: (order: OrderType) => void,
};
export type OrderType = {
  increment_id: number,
  created_at: string,
  grand_total: number,
  items: OrderItemType[],
  total_item_count: number,
  is_gift: boolean,
};
export type OrderItemType = {
  product_image: string,
};
