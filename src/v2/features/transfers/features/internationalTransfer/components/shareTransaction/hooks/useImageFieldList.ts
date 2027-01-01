/**
 * Hook for building image field list for transaction sharing
 */

import {useMemo} from 'react';
import {useTranslation} from 'react-i18next';
import {useSelector} from 'react-redux';
import {getUserConsumerName} from 'src/redux/redux.selectors';
import {Util} from 'src/util';
import languageUtil from 'src/util/languageUtil';
import {ITransactionDetails} from 'src/v2/features/transfers/business/types';
import {TransferOption} from 'src/v2/features/transfers/business/constants';
import {useInternationalTransferContext} from '../../../context/useInternationalTransferContext';
import {TransferJourneyMode} from '../../../types';
import {
  formatTransactionDateTime,
  isMTO,
  formatAmountWithCurrency,
  getFormattedBankName,
  getDeliveryOptionLabel,
} from '../../../utils/shareTransactionUtils';
import {getMTOName} from '../../../utils/mtoUtils';
import {TRANSFER_TYPES, getMTOLogoName} from './constants';

/**
 * Translation function type with interpolation support
 */
type TranslationFunction = (
  key: string,
  options?: Record<string, string>
) => string;

const getTopSectionLabel = (
  transactionDetails: ITransactionDetails,
  t: TranslationFunction,
  isGlobalWalletMode: boolean
): string => {
  if (
    isGlobalWalletMode ||
    transactionDetails?.MTO === Util.Constants.TRANSFER_OPTIONS.GLOBAL_WALLET
  ) {
    return t('IntTransfer.ShareTrans.Label');
  }

  if (isMTO(transactionDetails, TransferOption.MONEYGRAM)) {
    const headerValue = t('IntTransfer.TransferDet.Header1');
    return t('InTransfer.ToTrans.Label1', {value: headerValue});
  }

  if (isMTO(transactionDetails, TransferOption.TRANSFAST)) {
    return t('InTransfer.ToTransFast.Label1');
  }

  if (isMTO(transactionDetails, TransferOption.WU)) {
    return t('InTransfer.ToWU.Label1');
  }

  if (isMTO(transactionDetails, TransferOption.RIA)) {
    return t('InTransfer.RiaMShare.Hint');
  }

  return t('IntTransfer.TransferDet.Header2');
};

const getMTOLogo = (
  transactionDetails: ITransactionDetails,
  isGlobalWalletMode: boolean
): string | undefined => {
  if (
    isGlobalWalletMode ||
    transactionDetails?.MTO === Util.Constants.TRANSFER_OPTIONS.GLOBAL_WALLET
  ) {
    return undefined;
  }
  return getMTOLogoName(transactionDetails?.MTO);
};

const getServiceDisplayName = (
  transactionDetails: ITransactionDetails,
  t: TranslationFunction,
  isGlobalWalletMode: boolean
): string => {
  if (isGlobalWalletMode) {
    return t('neopGlobalWallet.Dets.Label1');
  }
  const mtoNameKey = getMTOName(transactionDetails?.MTO);
  return (mtoNameKey && t(mtoNameKey)) || transactionDetails?.service || '';
};

/**
 * Get payout location value based on MTO
 */
const getPayoutLocationValue = (
  transactionDetails: ITransactionDetails,
  t: TranslationFunction
): string => {
  if (isMTO(transactionDetails, TransferOption.MONEYGRAM)) {
    return t('InTransfer.ToTrans2.Label1');
  }

  if (isMTO(transactionDetails, TransferOption.TRANSFAST)) {
    return t('InTransfer.ToTransFast.Label2');
  }

  if (isMTO(transactionDetails, TransferOption.WU)) {
    return t('InTransfer.ToTransFast.Label10');
  }

  if (isMTO(transactionDetails, TransferOption.RIA)) {
    return t('InTransfer.AnyRiaPayOutL.Label');
  }

  // H2H fallback
  const bankName = getFormattedBankName(transactionDetails?.bankName) || '';
  return `${bankName} ${t('IntTransfer.H2HPayout.Label1')}`.trim();
};

/**
 * Build list items for international transfer
 */
const buildInternationalTransferList = (
  transactionDetails: ITransactionDetails,
  userConsumerName: string | undefined,
  dateTimeFixed: string,
  t: TranslationFunction,
  isGlobalWalletMode: boolean
): Array<{label: string; value: string}> => {
  const list: Array<{label: string; value: string}> = [
    {
      label: 'IntTransfer.ShareTrans.Label6',
      value: languageUtil.translate(userConsumerName),
    },
    {
      label: 'IntTransfer.ShareTrans.Label1',
      value: transactionDetails?.receiver || '',
    },
  ];

  if (transactionDetails?.service || isGlobalWalletMode) {
    list.push({
      label: 'IntTransfer.ShareTrans.Label2',
      value: getServiceDisplayName(transactionDetails, t, isGlobalWalletMode),
    });
  }

  list.push({
    label: 'IntTransfer.ShareTrans.Label3',
    value: getDeliveryOptionLabel(transactionDetails, t),
  });

  // Bank deposit specific fields
  if (
    transactionDetails.deliveryOption ===
      Util.Constants.MTO_DELIVERY_OPTIONS.BANK_DEPOSIT &&
    transactionDetails.bankName
  ) {
    list.push({
      label: 'IntTransfer.ShareTrans.Label8',
      value: getFormattedBankName(transactionDetails.bankName) || '',
    });
  }

  // Mobile wallet specific fields
  if (
    transactionDetails.deliveryOption ===
      Util.Constants.MTO_DELIVERY_OPTIONS.MOBILE_WALLET &&
    transactionDetails.bankName &&
    transactionDetails.walletName
  ) {
    list.push({
      label: 'IntTransfer.Confirmation.Label9',
      value: transactionDetails.walletName,
    });
  }


  list.push(
    {
      label: 'IntTransfer.ShareTrans.Label4',
      value: dateTimeFixed,
    },
    {
      label: 'IntTransfer.ShareTrans.Label5',
      value: formatAmountWithCurrency(
        transactionDetails?.receivedAmount ?? transactionDetails?.destAmount,
        transactionDetails?.receivedCurrency ||
          transactionDetails?.receivedCountryISO
      ),
    }
  );

  // Cash pickup specific field
  if (
    transactionDetails?.deliveryOption ===
    Util.Constants.MONEY_GRAM_DELIVRY_OPTIONS_CONSTANT.CASH_PICKUP
  ) {
    const payoutLocationValue = getPayoutLocationValue(transactionDetails, t);
    if (payoutLocationValue) {
      list.push({
        label: 'IntTransfer.ShareTrans.Label7',
        value: payoutLocationValue,
      });
    }
  }

  return list.filter((item) => item.value);
};

export const useImageFieldList = (
  transactionDetails: ITransactionDetails,
  transferType: string
) => {
  const {t} = useTranslation();
  const userConsumerName = useSelector(getUserConsumerName);
  const context = useInternationalTransferContext();

  const isGlobalWalletMode =
    context?.states?.journeyMode === TransferJourneyMode.GLOBAL_WALLET;

  const topSectionLabel = useMemo(() => {
    if (transferType === TRANSFER_TYPES.INTERNATIONAL) {
      return getTopSectionLabel(transactionDetails, t, isGlobalWalletMode);
    }
    return '';
  }, [transferType, transactionDetails, t, isGlobalWalletMode]);

  const dateTimeFixed = useMemo(
    () => formatTransactionDateTime(transactionDetails?.transactionDateAndTime),
    [transactionDetails?.transactionDateAndTime]
  );

  const list = useMemo(() => {
    if (transferType === TRANSFER_TYPES.INTERNATIONAL) {
      return buildInternationalTransferList(
        transactionDetails,
        userConsumerName,
        dateTimeFixed,
        t,
        isGlobalWalletMode
      );
    }
    return [];
  }, [
    transferType,
    transactionDetails,
    userConsumerName,
    dateTimeFixed,
    t,
    isGlobalWalletMode,
  ]);

  const title = useMemo(() => {
    if (transferType === TRANSFER_TYPES.INTERNATIONAL) {
      return 'IntTransfer.ShareTrans.Title';
    }
    return '';
  }, [transferType, t]);

  const logo = useMemo(() => {
    if (transferType === TRANSFER_TYPES.INTERNATIONAL) {
      return getMTOLogo(transactionDetails, isGlobalWalletMode);
    }
    return undefined;
  }, [transferType, transactionDetails, isGlobalWalletMode]);

  const topSectionValue = useMemo(() => {
    if (transferType === TRANSFER_TYPES.INTERNATIONAL) {
      return transactionDetails?.referenceNumber || '';
    }
    return '';
  }, [transferType, transactionDetails]);

  return {topSectionLabel, list, title, logo, topSectionValue};
};
