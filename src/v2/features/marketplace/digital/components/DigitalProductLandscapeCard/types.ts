import {StyleProp, ViewStyle} from 'react-native';
import {DMPLandscapeProductType} from 'src/v2/features/marketplace/api/marketplace.types';

export type DigitalProductLandscapeCardProps = {
  product: DMPLandscapeProductType;
  withQuantityButtons?: boolean;
  onItemQuantityChanged?: (itemNumber: number, newQty: number) => void;
  theme?: 'blue' | 'default';
  nameNumberOfLines?: number;
  withCategory?: boolean;
  withQty?: boolean;
  imageWrapperStyles?: StyleProp<ViewStyle>;
  isQuantityUpdating?: boolean;
};
