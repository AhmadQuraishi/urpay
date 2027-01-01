export const INTERNATIONAL_TRANSFER_CONSTANTS = {
  defaultCurrencySAR: '﷼',
  defaultCountryCode: 'SAU',
} as const;

export enum BENEFICIARY_STATUS {
  BLOCKED = 'BLOCKED',
  UNDER_REVIEW = 'UNDERREVIEW',
  MORE_INFO_NEEDED = 'MOREINFONEEDED',
  ACTIVE = 'ACTIVE',
}

export enum MTO_STATUS {
  LOADING = 'loading',
  SUCCESS = 'success',
  FAILED = 'failed',
}

export enum PROMO_CODE_STATUS {
  IDLE = 'idle',
  APPLIED = 'applied',
  APPLYING = 'applying',
  REMOVING = 'removing',
}

// Re-export error codes
export {TRANSFER_ERROR_CODES} from './constants/errorCodes';
