export interface ICarouselController {
  loading: boolean;
  withError: boolean;
  data: any;
  itemWidth: number;
  itemHeight: number;
  onRetry: () => Promise<void>;
  onItemPress: (item: any, index?: number) => void;
  viewAll?: () => void;
}
