import {GetProductListConfig} from 'src/v2/features/marketplace/api/marketplace.types';
import {GiftModeType} from 'src/v2/features/marketplace/screens/landingPage/types';
import {StyleProp, ViewStyle} from 'react-native';

export type HorizontalProductsCarouselProps = {
  onViewMore?: () => void;
  configuration?: GetProductListConfig | GetProductListConfig[];
  title?: string;
  addToCart?: (sku: string) => Promise<void>;
  containerStyles?: StyleProp<ViewStyle>;
  mainWrapper?: StyleProp<ViewStyle>;
  withHeartIcon?: boolean;
  gap?:number
};
