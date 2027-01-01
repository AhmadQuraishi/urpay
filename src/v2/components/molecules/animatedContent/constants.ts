export const ANIMATED_CONTENT_TYPES = {
  DEFAULT: 'default',
  COMPACT: 'compact',
  FULLSCREEN: 'fullscreen',
} as const;

export const SCROLL_BEHAVIORS = {
  SMOOTH: 'smooth',
  INSTANT: 'instant',
  BOUNCE: 'bounce',
} as const;

export const SCROLL_THRESHOLDS = {
  STORE_FRONT_HIDE: 20,
  MAIN_SCROLL_DISABLE: 10,
  INNER_SCROLL_MINIMUM: 200,
} as const;

export const ANIMATION_CONFIG = {
  SCALE_INPUT_RANGE: [0, 80],
  SCALE_OUTPUT_RANGE: [1.3, 1],
  SCROLL_EVENT_THROTTLE: 16,
  SNAP_INTERVAL: 100,
  READY_DELAY: 256,
} as const;

export const DIMENSIONS = {
  SCREEN_HEIGHT_PERCENTAGE: 0.96,
  Z_INDEX_STORE_FRONT: 100,
} as const;

export type AnimatedContentType = (typeof ANIMATED_CONTENT_TYPES)[keyof typeof ANIMATED_CONTENT_TYPES];
export type ScrollBehavior = (typeof SCROLL_BEHAVIORS)[keyof typeof SCROLL_BEHAVIORS];
