export enum SearchScreenComponent {
  SearchBar = 'SearchBar',
  CategoriesList = 'CategoriesList',
  ProductsList = 'ProductsList',
  PromotionalProductsList = 'PromotionalProductsList',
  Filters = 'Filters',
}

export enum MarketPlaceErrorCode {
  NOTIFY_ME_REQUEST_FAILED = 'E250501',
}

export enum CartType {
  Normal = 0,
  BuyNow = 1,
  Gift = 2,
}

export type LightShadow = {
  shadowOpacity?: number;
  shadowRadius?: number;
  width?: number;
  height?: number;
  elevation?: number;
  shadowColor?: string;
};
