/**
 * Hook for generating share text from transaction details
 */

import {useMemo} from 'react';
import {useTranslation} from 'react-i18next';
import {useSelector} from 'react-redux';
import {
  getUserConsumerFirstName,
  getUserConsumerName,
} from 'src/redux/redux.selectors';
import {Util} from 'src/util';
import languageUtil from 'src/util/languageUtil';
import {ITransactionDetails} from 'src/v2/features/transfers/business/types';
import {
  TransferOption,
  getTransferOptionConstant,
} from 'src/v2/features/transfers/business/constants';
import {useInternationalTransferContext} from '../../../context/useInternationalTransferContext';
import {TransferJourneyMode} from '../../../types';
import {
  formatTransactionDate,
  isMusanedTransaction,
  formatAmountWithCurrency,
  formatAmountString,
  getFormattedBankName,
  getDeliveryOptionLabel,
  buildCommonInterpolationParams,
} from '../../../utils/shareTransactionUtils';
import {SHARE_TEXT_MESSAGE_MAPS} from './constants';

/**
 * Build H2H interpolation parameters
 */
const buildH2HInterpolationParams = (
  transactionDetails: ITransactionDetails,
  commonParams: Record<string, string>,
  t: (key: string) => string
): Record<string, string> => {
  return {
    ...commonParams,
    deliveryOption: getDeliveryOptionLabel(transactionDetails, t),
    amount: formatAmountString(
      transactionDetails?.receivedAmount,
      transactionDetails?.receivedCurrency
    ),
    bankName: transactionDetails?.bankName || '',
    payoutLocation: `${transactionDetails?.bankName || ''} ${t(
      'IntTransfer.H2HPayout.Label1'
    )}`.trim(),
    WALLET_NAME: transactionDetails?.walletName || '',
  };
};

/**
 * Build MoneyGram interpolation parameters
 */
const buildMoneyGramInterpolationParams = (
  transactionDetails: ITransactionDetails,
  commonParams: Record<string, string>,
  t: (key: string) => string
): Record<string, string> => {
  return {
    ...commonParams,
    deliveryOption: getDeliveryOptionLabel(transactionDetails, t, 'MoneyGram'),
    amount: formatAmountWithCurrency(
      transactionDetails?.receivedAmount,
      transactionDetails?.receivedCurrency
    ),
    message: (transactionDetails?.message as string) || '',
    payoutLocation: transactionDetails.payoutLocation || '',
    WALLET_NAME: transactionDetails.walletName || '',
    bankName: getFormattedBankName(transactionDetails?.bankName) || '',
  };
};

/**
 * Build TransFast interpolation parameters
 */
const buildTransFastInterpolationParams = (
  transactionDetails: ITransactionDetails,
  commonParams: Record<string, string>,
  t: (key: string) => string
): Record<string, string> => {
  return {
    ...commonParams,
    deliveryOption: getDeliveryOptionLabel(transactionDetails, t),
    amount: formatAmountWithCurrency(
      transactionDetails?.receivedAmount,
      transactionDetails?.receivedCurrency
    ),
    bankName: transactionDetails?.bankName || '',
    payoutLocation: t('InTransfer.ToTransFast.Label2'),
    WALLET_NAME: transactionDetails?.walletName || '',
  };
};

/**
 * Build Western Union interpolation parameters
 */
const buildWUInterpolationParams = (
  transactionDetails: ITransactionDetails,
  commonParams: Record<string, string>,
  t: (key: string) => string
): Record<string, string> => {
  const amount = formatAmountWithCurrency(
    transactionDetails?.receivedAmount,
    transactionDetails?.receivedCurrency
  );
  const deliveryOptionLabel = getDeliveryOptionLabel(transactionDetails, t);

  return {
    ...commonParams,
    // WU-specific uppercase keys
    CUST_FIRST_NAME: commonParams.name,
    DELEIVERY_OPTION: deliveryOptionLabel,
    WU_TRN_REFERENCE_NUM: transactionDetails?.referenceNumber || '',
    RECEIVER_NAME: transactionDetails?.receiver || '',
    SENDER_FULL_NAME: commonParams.sender,
    WU_TRN_AMOUNT: amount,
    WU_TRN_DATETIME: commonParams.date,
    TRANSFER_STATUS: transactionDetails.status || '',
    // Standard keys (duplicated for compatibility)
    deliveryOption: deliveryOptionLabel,
    amount,
    bankName: transactionDetails?.bankName || '',
    payoutLocation: t(
      'general.transactionRequestType.PAYOUTLOCATION_WESTERN_UNION'
    ),
    WALLET_NAME: transactionDetails?.walletName || '',
  };
};

/**
 * Build RIA interpolation parameters
 */
const buildRIAInterpolationParams = (
  transactionDetails: ITransactionDetails,
  commonParams: Record<string, string>,
  t: (key: string) => string
): Record<string, string> => {
  const amount = formatAmountWithCurrency(
    transactionDetails?.receivedAmount,
    transactionDetails?.receivedCurrency
  );

  return {
    ...commonParams,
    // RIA-specific keys
    SENDER_FULL_NAME: commonParams.sender,
    CUST_FIRST_NAME: commonParams.name,
    PROVIDER_NAME: transactionDetails?.service || '',
    DELEIVERY_OPTION: t(`beneficiaries.${transactionDetails?.deliveryOption}`),
    RIA_TRN_REFERENCE_NUM: transactionDetails?.referenceNumber || '',
    RECEIVER_NAME: transactionDetails?.receiver || '',
    RIA_TRN_AMOUNT: amount,
    ISO_CURRENCY_3_DIGITS: transactionDetails?.receivedCurrency || '',
    RIA_TRN_DATETIME: commonParams.date,
    TRANSFER_STATUS: transactionDetails?.status || '',
    // Standard keys for compatibility
    deliveryOption: t(`beneficiaries.${transactionDetails?.deliveryOption}`),
    amount,
  };
};

/**
 * MTO-specific interpolation param builders
 */
const INTERPOLATION_BUILDERS = {
  [getTransferOptionConstant(TransferOption.H2H)]: buildH2HInterpolationParams,
  [getTransferOptionConstant(TransferOption.MONEYGRAM)]:
    buildMoneyGramInterpolationParams,
  [getTransferOptionConstant(TransferOption.TRANSFAST)]:
    buildTransFastInterpolationParams,
  [getTransferOptionConstant(TransferOption.WU)]: buildWUInterpolationParams,
  [getTransferOptionConstant(TransferOption.RIA)]: buildRIAInterpolationParams,
} as const;

/**
 * Get message map for transaction type
 */
const getMessageMap = (
  transactionRequestTypeValue: string | undefined
):
  | (typeof SHARE_TEXT_MESSAGE_MAPS)[keyof typeof SHARE_TEXT_MESSAGE_MAPS]
  | null => {
  if (!transactionRequestTypeValue) return null;

  const h2hConstant = getTransferOptionConstant(TransferOption.H2H);
  const wuConstant = getTransferOptionConstant(TransferOption.WU);

  // Check transaction request types
  if (
    transactionRequestTypeValue ===
    Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM
  ) {
    return SHARE_TEXT_MESSAGE_MAPS.MONEYGRAM;
  }

  if (
    transactionRequestTypeValue ===
    Util.Constants.TRANSACTION_REQUEST_TYPES.TRANSFAST_TRANSFER
  ) {
    return SHARE_TEXT_MESSAGE_MAPS.TRANSFAST;
  }

  if (
    transactionRequestTypeValue === h2hConstant ||
    transactionRequestTypeValue ===
      Util.Constants.TRANSACTION_REQUEST_TYPES.H2H_CASH ||
    transactionRequestTypeValue ===
      Util.Constants.TRANSACTION_REQUEST_TYPES.H2H_ACCOUNT_DEPOSIT
  ) {
    return SHARE_TEXT_MESSAGE_MAPS.H2H;
  }

  if (
    transactionRequestTypeValue ===
      Util.Constants.TRANSACTION_REQUEST_TYPES.WU_ACCOUNT_DEPOSIT ||
    transactionRequestTypeValue ===
      Util.Constants.TRANSACTION_REQUEST_TYPES.WU_CASH_TRANSFER ||
    transactionRequestTypeValue ===
      Util.Constants.TRANSACTION_REQUEST_TYPES.WU_WALLET_TRANSFER ||
    transactionRequestTypeValue === wuConstant
  ) {
    return SHARE_TEXT_MESSAGE_MAPS.WU;
  }

  // Check for RIA
  const riaConstant = getTransferOptionConstant(TransferOption.RIA);
  if (
    transactionRequestTypeValue === riaConstant ||
    transactionRequestTypeValue === Util.Constants.TRANSFER_OPTIONS.RIA
  ) {
    return SHARE_TEXT_MESSAGE_MAPS.RIA;
  }

  return null;
};

export const useShareTextHelper = (
  transactionDetails: ITransactionDetails
): string => {
  const {t} = useTranslation();
  const context = useInternationalTransferContext();

  const firstNameConsumer = useSelector(getUserConsumerFirstName);
  const userConsumerName = useSelector(getUserConsumerName);

  const isGlobalWalletMode =
    context?.states?.journeyMode === TransferJourneyMode.GLOBAL_WALLET;

  const isMusaned = isMusanedTransaction(transactionDetails);
  const dateTimeFixed = useMemo(
    () =>
      formatTransactionDate(
        transactionDetails?.transactionDateAndTime,
        isMusaned
      ),
    [transactionDetails?.transactionDateAndTime, isMusaned]
  );

  const commonParams = useMemo(
    () =>
      buildCommonInterpolationParams(
        transactionDetails,
        firstNameConsumer,
        userConsumerName,
        dateTimeFixed,
        t,
        isGlobalWalletMode
      ),
    [
      transactionDetails,
      firstNameConsumer,
      userConsumerName,
      dateTimeFixed,
      t,
      isGlobalWalletMode,
    ]
  );

  const transactionRequestTypeValue =
    transactionDetails.transactionRequestTypeValue ||
    transactionDetails.transactionRequestType;

  const deliveryOption = transactionDetails?.deliveryOption || '';
  const messageMap = getMessageMap(transactionRequestTypeValue);

  // Special handling for RIA to match legacy format exactly
  if (transactionRequestTypeValue === Util.Constants.TRANSFER_OPTIONS.RIA ||
      transactionRequestTypeValue === 'RIA_CASH') {
    const firstNameConsumer = useSelector(getUserConsumerFirstName);
    const userConsumerName = useSelector(getUserConsumerName);
    const amount = Util.Functions.MoneyFormat(transactionDetails?.receivedAmount || 0) + ' ' + (transactionDetails?.receivedCurrency || 'USD');
    const date = dateTimeFixed;
    const sender = languageUtil.translate(userConsumerName);
    const receiver = transactionDetails?.receiver || '';
    const reference = transactionDetails?.referenceNumber || '';
    const service = transactionDetails?.service || '';
    const status = transactionDetails?.status || '';
    const deliveryOptionLabel = t(`beneficiaries.${deliveryOption}`);
    
    return t('InTransfer.RiaShareText.Des2', {
      SENDER_FULL_NAME: sender,
      CUST_FIRST_NAME: languageUtil.translate(firstNameConsumer),
      PROVIDER_NAME: service,
      DELEIVERY_OPTION: deliveryOptionLabel,
      RIA_TRN_REFERENCE_NUM: reference,
      RECEIVER_NAME: receiver,
      RIA_TRN_AMOUNT: amount,
      ISO_CURRENCY_3_DIGITS: transactionDetails?.receivedCurrency || 'USD',
      RIA_TRN_DATETIME: date,
      TRANSFER_STATUS: status,
    });
  }

  if (!messageMap) return '';

  // Get the appropriate builder function
  const riaConstant = getTransferOptionConstant(TransferOption.RIA);
  const builderKey =
    transactionRequestTypeValue ===
    Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM
      ? getTransferOptionConstant(TransferOption.MONEYGRAM)
      : transactionRequestTypeValue ===
          Util.Constants.TRANSACTION_REQUEST_TYPES.TRANSFAST_TRANSFER
        ? getTransferOptionConstant(TransferOption.TRANSFAST)
        : transactionRequestTypeValue ===
              Util.Constants.TRANSACTION_REQUEST_TYPES.WU_ACCOUNT_DEPOSIT ||
            transactionRequestTypeValue ===
              Util.Constants.TRANSACTION_REQUEST_TYPES.WU_CASH_TRANSFER ||
            transactionRequestTypeValue ===
              Util.Constants.TRANSACTION_REQUEST_TYPES.WU_WALLET_TRANSFER ||
            transactionRequestTypeValue ===
              getTransferOptionConstant(TransferOption.WU)
          ? getTransferOptionConstant(TransferOption.WU)
          : transactionRequestTypeValue === riaConstant ||
              transactionRequestTypeValue === Util.Constants.TRANSFER_OPTIONS.RIA
            ? riaConstant
            : getTransferOptionConstant(TransferOption.H2H);

  const buildParams =
    INTERPOLATION_BUILDERS[builderKey as keyof typeof INTERPOLATION_BUILDERS] ||
    buildH2HInterpolationParams;

  const params = buildParams(transactionDetails, commonParams, t);
  return t(messageMap[deliveryOption] || '', params);
};
