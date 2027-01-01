export type VerticalProductsListProps = {
  containerStyles?: any;
  onRefresh?: () => void;
  isRefreshing?: boolean;
};

export type VerticalProductsListRef = {
  refresh: () => void;
};
