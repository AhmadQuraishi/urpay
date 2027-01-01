import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigation, StackActions } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { useInternationalTransferContext } from '../../context/useInternationalTransferContext';
import { Util } from 'urpay/utils';
import { mtoFactory } from 'src/v2/features/transfers/business/factories';
import { getMTOIconPath, getMTOName } from '../../utils/mtoUtils';
import {
  DeliveryOption,
  getDeliveryOptionConstant,
} from 'src/v2/features/transfers/business/constants';
import type { ICardDataItem } from '../../types';
import { useTheme } from 'src/Theme/useTheme';
import { useConfirmationValidation } from '../../hooks/useConfirmationValidation';
import { type IFeeChangeModalRef } from '../../components';
import {
  InternationalTransferScreenNames,
  TransferJourneyMode,
} from '../../types';

export const useController = () => {
  const { t } = useTranslation();
  const context = useInternationalTransferContext();
  const [loading, setLoading] = useState(false);
  const feeChangeModalRef = useRef<IFeeChangeModalRef>(null);
  const navigation = useNavigation();
  const { AppStylesV2 } = useTheme();

  const transferOption = context?.states?.selectedMtoId;
  const vCashAmount = context?.states?.vCashAmount;

  // Get receiverCurrency from context (receiverCurrency) - calculated from context, changeable via setValues
  const receiverCurrency =
    context?.states?.receiverCurrency?.currencyIso3Code || '';

  // Check if we're in Wallet International mode
  const isGlobalWalletMode =
    context?.states?.journeyMode === TransferJourneyMode.GLOBAL_WALLET;

  // Confirmation hook - just navigates to OTP (validation already done before confirmation)
  const { onConfirm: onConfirmValidation } = useConfirmationValidation({
    context,
  });

  // Show fee change modal if errorCode exists
  useEffect(() => {
    const timer = setTimeout(() => {
      const { errorCode, showFeeChangeModal } = context?.states || {};
      if (errorCode && showFeeChangeModal) {
        feeChangeModalRef.current?.open();
      }
    }, 1000);
    return () => clearTimeout(timer);
  }, [context?.states?.errorCode, context?.states?.showFeeChangeModal]);

  // Calculate total amount for display
  const totalAmount = useMemo(() => {
    const fromSAR = context?.states?.fromSAR ?? true;
    const resultData = context?.states?.resultData;
    const amount = fromSAR
      ? typeof resultData?.sendAmtTotal === 'number'
        ? resultData.sendAmtTotal
        : 0
      : typeof resultData?.receivedAmt === 'number'
      ? resultData.receivedAmt
      : 0;
    return Util.Functions.MoneyFormat(amount);
  }, [context?.states?.fromSAR, context?.states?.resultData]);

  const [integerPart, fractionalPart] = totalAmount.split('.');

  // Confirm and proceed to OTP (using hook)
  const onConfirm = useCallback(
    () => onConfirmValidation(setLoading),
    [onConfirmValidation]
  );

  // Go back to previous step
  const onPrev = useCallback(() => {
    context?.goToPrev?.();
  }, [context]);

  // Handle edit amount - navigate back to transfer fee screen
  const onEditAmount = useCallback(() => {
    navigation.dispatch(
      StackActions.popTo(InternationalTransferScreenNames.ENTER_AMOUNT)
    );
  }, [context]);

  const amountYoullPayData = useMemo<ICardDataItem[]>(() => {
    const resultData = context?.states?.resultData;
    const transferredAmount =
      resultData?.sendAmt ?? context?.states?.sendAmount ?? 0;
    const transferFees = resultData?.fees ?? context?.states?.fees ?? 0;
    const vatAmount = resultData?.vat ?? context?.states?.vat ?? 0;
    let totalAmount =
      resultData?.sendAmtTotal ??
      context?.states?.sendAmountIncludeFeesAndVat ??
      0;

    if (totalAmount < transferredAmount) {
      const calculatedTotal = transferredAmount + transferFees + vatAmount;
      totalAmount =
        calculatedTotal > transferredAmount
          ? calculatedTotal
          : transferredAmount;
    }

    const data: ICardDataItem[] = [
      {
        id: 'transferred-amount',
        title: { key: 'transactions.transferAmount' },
        amount: Util.Functions.MoneyFormat(transferredAmount),
        trailingIconProps: {
          name: 'mage_pen',
          width: 20,
          height: 20,
          onPress: onEditAmount,
        },
      },
    ];

    if (transferFees > 0) {
      const countryCode =
        context?.states?.beneficiaryDetails?.countryCode ||
        context?.states?.receiverCountry?.countryCode;
      const deliveryOption = context?.states?.deliveryOption;
      const isPakistanBankDeposit =
        countryCode === 'PAK' &&
        deliveryOption?.toLocaleLowerCase() ===
          getDeliveryOptionConstant(DeliveryOption.BANK_DEPOSIT);

      data.push({
        id: 'transfer-fees',
        title: { key: 'transfer.fee' },
        amount: Util.Functions.MoneyFormat(transferFees),
        trailingIconProps:
          context?.openApplyFeesInfo && isPakistanBankDeposit
            ? {
                name: 'infoIconBlue',
                width: 20,
                height: 20,
                onPress: context.openApplyFeesInfo,
              }
            : undefined,
      });
    }

    if (vatAmount > 0) {
      data.push({
        id: 'vat',
        title: { key: 'transfer.vat' },
        amount: Util.Functions.MoneyFormat(vatAmount),
      });
    }

    // The vCash row sits above the unchanged total, matching Sadad.
    if (vCashAmount !== undefined) {
      data.push({
        id: 'vcash-applied',
        title: { key: 'neopVirtualMoney.Confirm.Label4' },
        amount: Util.Functions.MoneyFormat(vCashAmount),
        amountProps: { textColor: AppStylesV2.content_positive },
      });
    }

    data.push({
      id: 'total-amount',
      title: { key: 'transfer.total' },
      amount: Util.Functions.MoneyFormat(totalAmount),
    });

    return data;
  }, [
    context?.states?.resultData,
    context?.states?.sendAmount,
    context?.states?.fees,
    context?.states?.vat,
    context?.states?.sendAmountIncludeFeesAndVat,
    context?.states?.beneficiaryDetails?.countryCode,
    context?.states?.receiverCountry?.countryCode,
    context?.states?.deliveryOption,
    context?.openApplyFeesInfo,
    onEditAmount,
    vCashAmount,
    AppStylesV2.content_positive,
  ]);

  const recipientWillReceiveData = useMemo<ICardDataItem[]>(() => {
    const beneficiaryDetails = context?.states?.beneficiaryDetails;
    if (!beneficiaryDetails) return [];

    const resultData = context?.states?.resultData;
    const receivedAmount =
      resultData?.receivedAmt ?? context?.states?.receiveAmount ?? 0;
    const receivedCurrency =
      resultData?.receivedCurrency ?? beneficiaryDetails.receiverCurrency ?? '';
    const data: ICardDataItem[] = [
      {
        id: 'received-amount',
        title: { key: 'transactions.receivedAmount' },
        amount: Util.Functions.MoneyFormat(receivedAmount),
        currency: receivedCurrency,
      },
    ];

    if (transferOption) {
      const adapter = mtoFactory.getAdapter(transferOption);
      const bankName = adapter.getBankName?.(beneficiaryDetails);
      if (bankName) {
        data.push({
          id: 'bank-name',
          title: { key: 'beneficiaries.bankName' },
          subtitle: bankName,
        });
      }

      const accountNumber = adapter.getAccountNumber?.(beneficiaryDetails);
      if (accountNumber) {
        data.push({
          id: 'account-number',
          title: { key: 'beneficiaries.accountNumber' },
          subtitle: accountNumber,
        });
      }
    }
    if (context?.states?.journeyMode === TransferJourneyMode.GLOBAL_WALLET) {
      data.push({
        id: 'wallet-international-mode',
        title: { key: 'moneyGram.exchangeRate' },
        subtitle: {
          key: 'moneyGram.conversionRate3',
          interpolationMap: {
            exchange: String(
              context.resultData?.exchangeRate ??
                context?.states?.exchangeRate ??
                '0'
            ),
            currency: beneficiaryDetails.receiverCurrency ?? '',
          },
        },
      });
    }

    return data;
  }, [
    context?.states?.beneficiaryDetails,
    context?.states?.resultData,
    context?.states?.receiveAmount,
    context?.states?.journeyMode,
    context?.states?.exchangeRate,
    transferOption,
  ]);

  // Get exchange rate
  const exchangeRate = useMemo(() => {
    const rate =
      context?.states?.resultData?.exchangeRate ||
      context?.states?.exchangeRate ||
      context?.states?.validateResponse?.exchangeRate;
    return rate && receiverCurrency
      ? `1 SAR = ${rate} ${receiverCurrency}`
      : undefined;
  }, [
    context?.states?.exchangeRate,
    context?.states?.validateResponse?.exchangeRate,
    context?.states?.resultData?.exchangeRate,
    receiverCurrency,
  ]);

  // Get delivery option label - use consolidated fields from context
  const deliveryOptionLabel = useMemo(() => {
    const deliveryOption = context?.states?.deliveryOption;
    const countryCode = context?.states?.receiverCountry?.countryCode;
    if (deliveryOption && countryCode && transferOption) {
      return Util.Functions.GetDeliveryOptionLabelValue(
        countryCode,
        deliveryOption,
        transferOption
      );
    }
    return '';
  }, [
    context?.states?.deliveryOption,
    context?.states?.receiverCountry?.countryCode,
    transferOption,
  ]);

  // Same pattern as purpose-of-transfer screen: Purpose.<code>
  const purposeOfTransferLabel = useMemo(() => {
    const code = context?.states?.purposeOfTransfer;
    if (!code) return '';
    return t(`Purpose.${code}`);
  }, [context?.states?.purposeOfTransfer, t]);

  // Get MTO name
  const mtoName = useMemo(() => getMTOName(transferOption), [transferOption]);

  const showPromoCode = useMemo(() => {
    if (!transferOption) return false;
    try {
      const adapter = mtoFactory.getAdapter(transferOption);
      return adapter.supportsPromoCode?.() === true;
    } catch {
      return false;
    }
  }, [transferOption]);

  return {
    // Data
    integerPart,
    fractionalPart,
    beneficiaryDetails: context?.states?.beneficiaryDetails,
    transferOption: context?.states?.selectedMtoId,
    fromSAR: context?.states?.fromSAR ?? true,
    receiverCurrency: receiverCurrency,
    accountHolderName: context?.states?.beneficiaryDetails?.accountHolderName,
    countryCode: context?.states?.receiverCountry?.countryCode,
    purposeOfTransfer: context?.states?.purposeOfTransfer,
    purposeOfTransferLabel,

    // Card data
    amountYoullPayData,
    recipientWillReceiveData,
    providerIconPath: getMTOIconPath(transferOption),
    providerName: mtoName,
    exchangeRate,
    deliveryOptionLabel,

    // State
    loading,
    isGlobalWalletMode,
    showPromoCode,

    // Actions
    onConfirm,
    onPrev,

    // Refs
    feeChangeModalRef,
    errorCode: context?.states?.errorCode,
  };
};
