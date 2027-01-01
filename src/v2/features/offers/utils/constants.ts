/**
 * Available sort options for offers listing
 */
export const SORT_OPTIONS = [
  {
    label: 'neopOffers.Filter.Option2',
    value: 'expiringsoon',
  },
] as const;

/**
 * Available filter options for offers by type
 */
export const FILTER_OPTIONS = [
  {
    label: 'neopOffers.Filter.Option1',
    value: 'online',
  },
  {
    label: 'neopOffers.Filter.Option3',
    value: 'instore',
  },
] as const;

/**
 * Timeout duration for geolocation requests (in milliseconds)
 */
export const LOCATION_TIMEOUT = 30000;

