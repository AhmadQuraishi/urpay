const AVATAR_SIZES = {
  XXS: 'xxs',
  SMALL: 'small',
  MEDIUM: 'medium',
  MEDIUM_I: 'mediumI',
  LARGE: 'large',
  XLARGE: 'xlarge',
} as const;

const BADGE_SIZES = {
  SMALL: 'small',
  LARGE: 'large',
} as const;

const BADGE_TYPE = '.badge';
const BADGE_ICON = '.icon';

const ICON_SIZE = {
  [AVATAR_SIZES.XXS]: AVATAR_SIZES.XXS + '_icon',
  [AVATAR_SIZES.SMALL]: AVATAR_SIZES.SMALL + '_icon',
  [AVATAR_SIZES.MEDIUM]: AVATAR_SIZES.MEDIUM + '_icon',
  [AVATAR_SIZES.MEDIUM_I]: AVATAR_SIZES.MEDIUM_I + '_icon',
  [AVATAR_SIZES.LARGE]: AVATAR_SIZES.LARGE + '_icon',
};

export { AVATAR_SIZES, BADGE_SIZES, BADGE_TYPE, BADGE_ICON, ICON_SIZE };
