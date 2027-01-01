// @flow

export type MarketplaceOrderResultCardProps = {
  orderDetails: OrderDetailsType,
  description: string,
  showCopy?: boolean,
  labelKey?: string,
  showCodeContainer?: boolean,
};

export type OrderDetailsType = {
  name: string,
  image_url: string,
};
