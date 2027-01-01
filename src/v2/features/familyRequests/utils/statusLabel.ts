import {AppStylesV2Type} from 'src/AppV2.style';

type StatusStyle = {
  label: {key: string};
  color: string;
  bgColor?: string;
};

type StatusLabelMap = Record<string, StatusStyle>;

export const statusLabel = (appStylesV2: AppStylesV2Type): StatusLabelMap => ({
  APPROVED: {
    label: {key: 'Approved.Status'},
    color: appStylesV2.background_positive,
  },
  PENDING: {
    label: {key: 'Pending.Status'},
    color: appStylesV2.content_paragraph,
  },
  REJECTED: {
    label: {key: 'Rejected.Status'},
    color: appStylesV2.content_negative,
  },
  CANCELLED: {
    label: {key: 'Canceled.Status'},
    color: appStylesV2.primary,
  },
  EXPIRED: {
    label: {key: 'Expired.Status'},
    color: appStylesV2.content_negative,
  },
  VERIFIED: {
    label: {key: 'Verified.Status'},
    color: appStylesV2.background_positive,
  },
  UNVERIFIED: {
    label: {key: 'NotVerified.Status'},
    color: appStylesV2.content_negative,
  },
});

export const requestDetailsStatusLabel = (
  appStylesV2: AppStylesV2Type,
): StatusLabelMap => ({
  APPROVED: {
    label: {key: 'Approved.Status'},
    color: appStylesV2.content_inverted,
    bgColor: appStylesV2.new_background_color_5,
  },
  PENDING: {
    label: {key: 'Pending.Status'},
    color: appStylesV2.content_inverted,
    bgColor: appStylesV2.new_background_color_7,
  },
  REJECTED: {
    label: {key: 'Rejected.Status'},
    color: appStylesV2.content_inverted,
    bgColor: appStylesV2.new_background_color_6,
  },
  CANCELLED: {
    label: {key: 'Canceled.Status'},
    color: appStylesV2.content_inverted,
    bgColor: appStylesV2.new_background_color_4,
  },
  EXPIRED: {
    label: {key: 'Expired.Status'},
    color: appStylesV2.content_inverted,
    bgColor: appStylesV2.new_background_color_6,
  },
  VERIFIED: {
    label: {key: 'Verified.Status'},
    color: appStylesV2.content_inverted,
    bgColor: appStylesV2.new_background_color_5,
  },
  UNVERIFIED: {
    label: {key: 'NotVerified.Status'},
    color: appStylesV2.content_inverted,
    bgColor: appStylesV2.new_background_color_6,
  },
});
