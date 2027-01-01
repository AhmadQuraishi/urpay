import { MarketplaceProduct } from 'src/v2/features/marketplace/api/marketplace.types';
import { Ref } from 'react';
import { Offer } from 'src/v2/features/marketplace/screens/productDetails/types';
import { ZainVoiceType } from 'src/v2/features/marketplace/screens/productDetails/types';
import { ScrollEvent } from 'react-native-reanimated';
import { StyleProp, ViewStyle } from 'react-native';
export type DigitalProductDetailsCardProps = {
  product?: MarketplaceProduct | void | null;
  scrollViewRef?: Ref<any>;
  scrollEnabled?: boolean;
  addQuantity?: (valueToAdd: number) => void;
  quantity?: number;
  onScroll?: (event: ScrollEvent) => void;
  onContentSizeChange?: (
    contentWidth: number,
    contentHeight: number
  ) => void | void;
  onSharePressed: () => void;
  offerDetails: Offer;
  zainVoice: ZainVoiceType;
  containerStyle?: StyleProp<ViewStyle>;
};

export type MeasureEvent = {
  x: number;
  y: number;
  width: number;
  height: number;
  pageX: number;
  pageY: number;
};
