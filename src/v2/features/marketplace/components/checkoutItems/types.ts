import { RefObject } from 'react';
import { BottomSheetRef } from 'src/v2/components/organisms/bottomSheet';
import {
  DigitalCartProduct,
  DMPCartTotalResponse,
} from 'src/v2/features/marketplace/api/marketplace.types';

export interface Product {
  image_url?: string;
  name?: string;
  sku?: string;
  product_type?: string;
  [key: string]: any;
}

export interface CheckoutItemsProps {
  products: DigitalCartProduct[];
  onPress?: () => void;
  itemsRef?: RefObject<BottomSheetRef>;
  t?: (fallback: string, key: string) => string;
  cart?: DMPCartTotalResponse;
  setCart?: (cart: DMPCartTotalResponse) => void;
  loading?: boolean;
  setLoading?: (loading: boolean) => void;
}
