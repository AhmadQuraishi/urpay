import {Util} from 'src/util';
import languageUtil from 'src/util/languageUtil';

import {useEffect, useRef} from 'react';

export const getBankIdFromBeneficiaryDetails = (beneficiaryDetails: any) =>
  beneficiaryDetails?.hostToHost?.bank?.bankCode;

export const getServiceProviderName = (transferOption: string) => {
  switch (transferOption) {
    case Util.Constants.TRANSFER_OPTIONS.WU:
      return languageUtil.t('IntTransfer.Providers.Header3');
    case Util.Constants.TRANSFER_OPTIONS.H2H:
      return languageUtil.t(
        'beneficiaries.' + Util.Constants.TRANSFER_OPTIONS.H2H
      );
    case Util.Constants.TRANSFER_OPTIONS.TRANSFAST:
      return languageUtil.t('IntTransfer.TransferDet.Header4');
    case Util.Constants.TRANSFER_OPTIONS.MONEYGRAM:
      return languageUtil.t(
        'beneficiaries.' + Util.Constants.TRANSFER_OPTIONS.MONEYGRAM
      );
    default:
      return '';
  }
};

export const useCheckOnScreen = () => {
  const isOnScreen = useRef(true);
  useEffect(() => {
    isOnScreen.current = true;
    return () => {
      isOnScreen.current = false;
    };
  }, []);

  return isOnScreen;
};

/**
 * Check if beneficiary is USA/USD/CASH_PICKUP combination
 * This is used for Western Union Cash Pickup to USA which requires State field
 */
export const isUSACashPickupWU = (
  countryCode?: string,
  currency?: string,
  deliveryOption?: string
): boolean => {
  return (
    countryCode === 'USA' &&
    currency === 'USD' &&
    deliveryOption ===
      Util.Constants.MONEY_GRAM_DELIVRY_OPTIONS_CONSTANT.CASH_PICKUP
  );
};
