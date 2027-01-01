
import type {
  CashBackType,
  MarketplaceProductType,
} from 'src/v2/features/marketplace/api/marketplace.types';

export enum MotivatingTagRule {
  DEFAULT = 'DEFAULT',
  OUT_OF_STOCK = 'OUT_OF_STOCK',
  CASH_BACK = 'CASH_BACK', // i.e Get 5% Cashback
  SPECIAL_PROMOTION = 'SPECIAL_PROMOTION', // i.e Buy 1 Get 1
  DISCOUNT = 'DISCOUNT',
  STOCK_HIGHLIGHT = 'STOCK_HIGHLIGHT', //i.e Almost sold out
  TOP_RANK = 'TOP_RANK',
  BEST_SELLER = 'BEST_SELLER',
}

export type MotivatingTagFactoryProps = {
  rules?: MotivatingTagRule[];
  tagPayload: MotivatingTagPayload;
  productType: MarketplaceProductType;
  with_icon?: boolean;
  size?: 'small' | 'medium';
};

export type MotivatingTagPayload = {
  bestseller_rank?: number | null | void;
  bestseller_text?: string | null | void;
  discount_rate?: string | null | void;
  cashback_value?: number | null | void;
  cashback_type?: CashBackType | null | void;
  is_in_stock?: boolean | null | void;
};
