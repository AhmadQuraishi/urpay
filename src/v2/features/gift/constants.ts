/**
 * Gift Feature Constants
 */

export const GIFT_CONSTANTS = {
  // Transaction type
  TRANSACTION_REQUEST_TYPE: 'COUT_GIFT_REQUEST',
  TRANSACTION_REQUEST_TYPE_CLAIM: 'CIN_GIFT_REQUEST',
  
  // Currency
  DEFAULT_CURRENCY: 'SAR',
  
  // User roles for gift requests
  USER_ROLE: {
    RECEIVER: 'RECEIVER',
    REQUESTER: 'REQUESTER',
  } as const,
  
  // Gift status
  STATUS: {
    PENDING: 'PENDING',
    COMPLETED: 'COMPLETED',
    EXPIRED: 'EXPIRED',
    CANCELLED: 'CANCELLED',
  } as const,
  
  // Pagination
  PAGINATION: {
    DEFAULT_LIMIT: 20,
    DEFAULT_OFFSET: 0,
  },
  
  // Validation
  MAX_MESSAGE_LENGTH: 80,
  MAX_AMOUNT_DIGITS: 5,
  MAX_AMOUNT_DECIMALS: 2,
};

export default GIFT_CONSTANTS;
