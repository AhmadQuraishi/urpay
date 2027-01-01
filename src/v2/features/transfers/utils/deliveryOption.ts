/**
 * Delivery Option Utilities
 *
 * Utility functions for delivery option related operations.
 */

import {DeliveryOption} from '../business/constants';

/**
 * Map delivery option values to icon names
 *
 * @param value - Delivery option value (e.g., 'BANK_DEPOSIT', 'CASH_PICKUP', etc.)
 * @returns Icon name for the delivery option
 */
export const getDeliveryOptionIcon = (deliveryOptionCode: string): string => {
  const iconMap: Record<string, string> = {
    [DeliveryOption.BANK_DEPOSIT]: 'bankV2',
    [DeliveryOption.CASH_PICKUP]: 'cashHandV2',
    [DeliveryOption.WALLET_TRANSFER]: 'RevampWalletOption',
    [DeliveryOption.WILL_CALL]: 'cashHandV2',
    [DeliveryOption.DIRECT_TO_ACCT]: 'RevampWalletOption',
  };

  return iconMap[deliveryOptionCode] || 'deliveryOption';
};
