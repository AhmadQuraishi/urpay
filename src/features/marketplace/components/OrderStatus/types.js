//@flow

export type OrderStatusTypes = {
  status:
    | 'pending'
    | 'pending_payment'
    | 'processing'
    | 'complete'
    | 'canceled'
    | 'refunded'
    | 'offline-refunded'
    | 'online-part-refunded'
    | 'offline-part-refunded',
  shipmentStatuses?: Array<
    'NEW' | 'CONFIRMED' | 'OUT_FOR_DELIVERY' | 'DELIVERED',
  >,
};
