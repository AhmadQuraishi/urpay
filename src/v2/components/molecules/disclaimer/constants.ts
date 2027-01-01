export const DISCLAMIER_TYPES = {
  DANGER: 'danger',
  WARNING: 'warning',
  INSURANCE: 'insurance',
  INFO: 'info',
  GENERAL: 'general',
  SUCCESS: 'success',
} as const;

export const ICON_MAP: Record<
  (typeof DISCLAMIER_TYPES)[keyof typeof DISCLAMIER_TYPES],
  string
> = {
  [DISCLAMIER_TYPES.DANGER]: 'RevampError',
  [DISCLAMIER_TYPES.INSURANCE]: 'RevampInsurance',
  [DISCLAMIER_TYPES.WARNING]: 'RevampTriangleExclamationMark',
  [DISCLAMIER_TYPES.INFO]: 'RevampBell',
  [DISCLAMIER_TYPES.GENERAL]: 'warningIcon',
  [DISCLAMIER_TYPES.SUCCESS]: 'warningIcon',
};
