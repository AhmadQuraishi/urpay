//@flow

import {useTheme} from 'src/Theme/useTheme';
import AppContext from 'urpay/utils/AppContext';

type ReturnType = Record<
  string,
  {label: string, color: string, bgColor?: string},
>;

export const statusLabel = (): ReturnType => {
  const {AppStylesV2} = useTheme();

  return {
    APPROVED: {
      label: AppContext.translate('Approved.Status'),
      color: AppStylesV2.background_positive,
    },
    PENDING: {
      label: AppContext.translate('Pending.Status'),
      color: AppStylesV2.content_paragraph,
    },
    REJECTED: {
      label: AppContext.translate('Rejected.Status'),
      color: AppStylesV2.content_negative,
    },
    CANCELLED: {
      label: AppContext.translate('Canceled.Status'),
      color: AppStylesV2.primary,
    },
    EXPIRED: {
      label: AppContext.translate('Expired.Status'),
      color: AppStylesV2.content_negative,
    },
    VERIFIED: {
      label: AppContext.translate('Verified.Status'),
      color: AppStylesV2.background_positive,
    },
    UNVERIFIED: {
      label: AppContext.translate('NotVerified.Status'),
      color: AppStylesV2.content_negative,
    },
  };
};

export const requestDetailsStatusLabel = (): ReturnType => {
  const {AppStylesV2} = useTheme();

  return {
    APPROVED: {
      label: AppContext.translate('Approved.Status'),
      color: AppStylesV2.content_inverted,
      bgColor: AppStylesV2.new_background_color_5,
    },
    PENDING: {
      label: AppContext.translate('Pending.Status'),
      color: AppStylesV2.content_inverted,
      bgColor: AppStylesV2.new_background_color_7,
    },
    REJECTED: {
      label: AppContext.translate('Rejected.Status'),
      color: AppStylesV2.content_inverted,
      bgColor: AppStylesV2.new_background_color_6,
    },
    CANCELLED: {
      label: AppContext.translate('Canceled.Status'),
      color: AppStylesV2.content_inverted,
      bgColor: AppStylesV2.new_background_color_4,
    },
    EXPIRED: {
      label: AppContext.translate('Expired.Status'),
      color: AppStylesV2.content_inverted,
      bgColor: AppStylesV2.new_background_color_6,
    },
    VERIFIED: {
      label: AppContext.translate('Verified.Status'),
      color: AppStylesV2.content_inverted,
      bgColor: AppStylesV2.new_background_color_5,
    },
    UNVERIFIED: {
      label: AppContext.translate('NotVerified.Status'),
      color: AppStylesV2.content_inverted,
      bgColor: AppStylesV2.new_background_color_6,
    },
  };
};
