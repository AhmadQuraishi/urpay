const CLOSE_INDICATORS = {
  POP: 'pop',
  DISMISS: 'dismiss',
  POP_TO_TOP: 'popToTop',
  NONE: 'none',
  BOTH: 'both',
  CUSTOM: 'custom',
} as const;

const HEADER_MODE = {
  COMPACT: 'compact',
  DEFAULT: 'default',
} as const;

export {CLOSE_INDICATORS, HEADER_MODE};
