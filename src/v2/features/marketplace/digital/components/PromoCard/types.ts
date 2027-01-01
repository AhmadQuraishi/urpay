
import {getScreenWidth} from 'urpay/utils/dimensionsUtil';
import {GetDMPInquiryResItemType} from 'src/v2/features/marketplace/api/marketplace.types';
import {LabelTranslationType} from 'src/v2/components/atoms/text';

export type PromoCardProps = {
  promoData?: GetDMPInquiryResItemType;
  onPressItem?: (item: GetDMPInquiryResItemType) => void;
  skeleton?: boolean;
  actionTitle?: LabelTranslationType;
};

export const HORIZONTAL_PADDING = 16;
export const PROMO_CARD_BACKGROUND_ICON_ASPECT_RATIO = 100 / 353;
export const PROMO_CARD_BACKGROUND_ICON_WIDTH: number =
  getScreenWidth() - 2 * HORIZONTAL_PADDING;
export const PROMO_CARD_BACKGROUND_ICON_HEIGHT =
  PROMO_CARD_BACKGROUND_ICON_WIDTH * PROMO_CARD_BACKGROUND_ICON_ASPECT_RATIO;
