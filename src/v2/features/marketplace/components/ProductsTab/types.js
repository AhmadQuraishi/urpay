// @flow

import {
  MarketplaceProductType,
  ProductListSortBy,
} from 'src/v2/features/marketplace/api/marketplace.types';

export const CarouselKey = {
  DEVICES: 'devices',
  VOUCHERS: 'vouchers',
};

export type ProductCarouselConfiguration = {
  key: string,
  label: string,
  onViewMore: () => void,
  tabs: CarouselTab[],
  isEnabled: () => void,
};

export type CarouselTab = {
  text: string,
  icon: string,
  configuration: {
    productType: MarketplaceProductType,
    filterOn?: ProductListSortBy,
    pageSize: number,
    categoryId?: string,
    isPhysicalProduct?: boolean,
  },
  iconSize: number,
};
