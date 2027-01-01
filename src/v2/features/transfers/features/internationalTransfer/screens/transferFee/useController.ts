import { useCallback, useMemo, useEffect } from 'react';
import { useInternationalTransferContext } from '../../context/useInternationalTransferContext';
import { Util } from 'urpay/utils';
import { buildTransferFeeResetState } from '../../utils/stateManagement';
import {
  InternationalTransferScreenNames,
  TransferJourneyMode,
} from '../../types';
import { calculateAmounts } from '../../utils/amountCalculations';
import { useAgentName } from '../../hooks/useAgentName';
import { useNavigation } from '@react-navigation/native';
import { useGlobalWalletEstimate } from '../../hooks/useGlobalWalletEstimate';
import { useSelector } from 'react-redux';
import { getUserAvailableBalance } from 'urpay/redux/redux.selectors';
import { useTranslation } from 'react-i18next';
import type { IEmptyViewProps } from 'src/v2/components/molecules/emptyView';
import API from 'urpay/api';
import VCashUtils from 'src/v2/features/vCash/utils';
import { useVCashContribution } from 'src/v2/features/vCash/hooks/useVCashContribution';

/**
 * TransferFee Screen Controller
 *
 * Manages:
 * - Navigation handlers (Next, Transfer Now, Done)
 * - Fee toggle logic
 * - Amount calculations and display
 * - Agent name loading
 * - Wallet International price estimation
 */
export const useController = () => {
  const context = useInternationalTransferContext();
  const navigation = useNavigation();
  const { t } = useTranslation();

  // Wallet International: run adapter-based price estimate and populate selectedMTO / amounts
  useGlobalWalletEstimate();
  const userAvailableBalance = useSelector(getUserAvailableBalance);

  // ============================================================================
  // Context State - Read all values once at the top
  // ============================================================================
  const states = context?.states;
  const setValues = context?.setValues;
  const goToScreen = context?.goToScreen;

  // Journey mode flags
  const journeyMode = states?.journeyMode;
  const isEstimatorMode = journeyMode === TransferJourneyMode.ESTIMATOR;

  // Core transfer values
  const mtoId = states?.selectedMtoId;
  const amount = states?.amount;
  const fromSAR = states?.fromSAR ?? true;
  const includeFeesAndVatOnSender = states?.includeFeesAndVatOnSender ?? true;

  // Beneficiary & routing info
  const beneficiaryDetails = states?.beneficiaryDetails;
  const receiverCountry = states?.receiverCountry;
  const receiverCurrency = states?.receiverCurrency;
  const deliveryOption = states?.deliveryOption;

  // Calculated amounts from MTO estimate
  const sendAmount = states?.sendAmount;
  const sendAmountIncludeFeesAndVat = states?.sendAmountIncludeFeesAndVat;
  const receiveAmount = states?.receiveAmount;
  const receiveAmountIncludeFeesAndVat = states?.receiveAmountIncludeFeesAndVat;
  const exchangeRate = states?.exchangeRate;
  const fees = states?.fees;
  const vat = states?.vat;

  // MTO selection state
  // selectedMTO is an object with full details (MTOName, MTOFees, exchangeRate, etc.)
  // It's populated when MTO is selected AND has price estimates loaded
  const selectedMTO = states?.selectedMTO;

  // Derived values
  const accountHolderName = beneficiaryDetails?.accountHolderName;
  const countryCode = receiverCountry?.countryCode;
  const receiverCurrencyCode = receiverCurrency?.currencyIso3Code;

  // Check if MTO is fully selected with all details (selectedMTO object exists)
  // This means MTO ID is set AND price estimates are loaded
  const hasSelectedMTO = !!selectedMTO;
  const { amount: vCashAmount, content: vCashContent } = useVCashContribution(
    VCashUtils.GetServiceIds().INTERNATIONAL_TRANSFER,
    false,
    mtoId
  );
  const selectableVCashContent = hasSelectedMTO ? vCashContent : null;

  // ============================================================================
  // Navigation Handlers
  // ============================================================================
  const onNext = useCallback(() => {
    setValues?.({ vCashAmount });
    goToScreen?.(InternationalTransferScreenNames.PURPOSE_OF_TRANSFER, {
      screenNameSuffix: mtoId,
    });
  }, [goToScreen, mtoId, setValues, vCashAmount]);

  const onTransferNow = useCallback(() => {
    if (isEstimatorMode) {
      // Calculate debit amount dynamically (usually fetched from context via calculations)
      const details = context?.states;
      const sendAmtInSAR = details?.fromSAR
        ? details?.sendAmount
        : details?.sendAmountIncludeFeesAndVat; // or whatever represents the actual deduction

      // But we already have senderDebitAmount computed down below! We just need to ensure onTransferNow has access to it.
      // We will re-read it from amountCalculations or access it directly if we lift the dependency.
      // Since amountCalculations is below onTransferNow, we can just use the states directly or calculate manually:
      const debitAmount = details?.includeFeesAndVatOnSender
        ? details?.sendAmountIncludeFeesAndVat
        : details?.sendAmount;

      const balance = userAvailableBalance || 0;

      if ((debitAmount || 0) > balance) {
        context?.openRemainingBalanceModal?.();
        return;
      }
    }
    setValues?.({ vCashAmount });
    goToScreen?.(InternationalTransferScreenNames.SELECT_BENEFICIARY);
  }, [
    goToScreen,
    isEstimatorMode,
    context,
    userAvailableBalance,
    setValues,
    vCashAmount,
  ]);

  const onDone = useCallback(() => {
    // @ts-ignore
    const parent = navigation.getParent();
    if (parent) {
      parent.goBack();
    } else {
      navigation.goBack();
    }
  }, [navigation]);

  // ============================================================================
  // Fee Toggle Handler
  // ============================================================================
  const onToggleIncludeFees = useCallback(() => {
    setValues?.({ includeFeesAndVatOnSender: !includeFeesAndVatOnSender });
  }, [includeFeesAndVatOnSender, setValues]);

  // ============================================================================
  // Header Subtitle (memoized)
  // ============================================================================
  const headerSubtitle = useMemo(() => {
    if (!receiverCurrencyCode) return undefined;

    if (deliveryOption) {
      const labelKey = Util.Functions.getDeliveryOptionLabel(deliveryOption);
      if (labelKey) {
        return {
          currency: receiverCurrencyCode,
          deliveryOptionKey: labelKey,
        };
      }
    }

    return receiverCurrencyCode;
  }, [receiverCurrencyCode, deliveryOption]);

  // ============================================================================
  // Agent Name Loading
  // ============================================================================
  const mgAgentId = beneficiaryDetails?.moneyGram?.agentId;
  const [agentName] = useAgentName(mtoId, beneficiaryDetails, mgAgentId);

  useEffect(() => {
    if (agentName) {
      setValues?.({ walletName: agentName });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [agentName]);

  // ============================================================================
  // Amount Calculations (memoized)
  // ============================================================================
  // Use selectedMTO to determine if we have estimates for calculations
  const amountCalculations = useMemo(
    () =>
      calculateAmounts(
        {
          fromSAR,
          includeFeesAndVatOnSender: includeFeesAndVatOnSender ?? false,
          sendAmount,
          sendAmountIncludeFeesAndVat,
          receiveAmount,
          receiveAmountIncludeFeesAndVat,
          receiverCurrency: receiverCurrencyCode,
        },
        amount,
        hasSelectedMTO
      ),
    [
      fromSAR,
      includeFeesAndVatOnSender,
      sendAmount,
      sendAmountIncludeFeesAndVat,
      receiveAmount,
      receiveAmountIncludeFeesAndVat,
      receiverCurrencyCode,
      amount,
      hasSelectedMTO,
    ]
  );

  const senderDebitAmount = amountCalculations.senderDebitAmount;
  const receiverAmountAndCurrency = amountCalculations.receiverAmount
    ? {
        amount: String(amountCalculations.receiverAmount),
        currency: amountCalculations.receiverCurrency || '',
      }
    : undefined;
  const sarDisplayAmount = amountCalculations.sarDisplayAmount;
  const receiverDisplayAmount = amountCalculations.receiverDisplayAmount;

  // ============================================================================
  // Validation
  // ============================================================================
  const isDisabledFeeAndvatCondition = useMemo(() => {
    return includeFeesAndVatOnSender
      ? (sendAmountIncludeFeesAndVat ?? 0) < 1 || (receiveAmount ?? 0) < 1
      : (sendAmount ?? 0) < 1 || (receiveAmountIncludeFeesAndVat ?? 0) < 1;
  }, [
    includeFeesAndVatOnSender,
    sendAmountIncludeFeesAndVat,
    receiveAmount,
    receiveAmountIncludeFeesAndVat,
    sendAmount,
  ]);

  const isNextDisabled = useMemo(
    () => !hasSelectedMTO || isDisabledFeeAndvatCondition,
    [hasSelectedMTO, isDisabledFeeAndvatCondition]
  );

  // ============================================================================
  // Country / Service availability check (error set by useMTOs into context)
  // ============================================================================
  const mtoBlockErrorCode = states?.mtoBlockErrorCode;

  const blockErrorViewProps = useMemo<IEmptyViewProps | null>(() => {
    if (!mtoBlockErrorCode) return null;

    const country = Util.Functions.getCountryNameFromCode(countryCode);
    const translatedDelivery = deliveryOption
      ? t(`beneficiaries.${deliveryOption}`)
      : '';

    if (mtoBlockErrorCode === API.CONSTANTS.ERRORS.COUNTRY_NOT_AVAILABLE) {
      return {
        iconName: 'Info',
        titleKey: { key: 'MoneyReq.Country.Title' },
        subTitleKey: {
          key: 'neopRemitt.NotSup.Des1',
          interpolationMap: { country },
        },
      };
    }

    if (
      mtoBlockErrorCode === API.CONSTANTS.ERRORS.SERVICE_NOT_AVAILABLE_1 ||
      mtoBlockErrorCode === API.CONSTANTS.ERRORS.SERVICE_NOT_AVAILABLE_2
    ) {
      const titleKey =
        mtoBlockErrorCode === API.CONSTANTS.ERRORS.SERVICE_NOT_AVAILABLE_2
          ? 'MoneyReq.Currency.Title'
          : 'MoneyReq.Trans2Count.Title';

      const message =
        mtoBlockErrorCode === API.CONSTANTS.ERRORS.SERVICE_NOT_AVAILABLE_1
          ? t('neopRemitt.NotSup.Des2', {
              deliveryOption: translatedDelivery,
              country,
            })
          : t('neopRemitt.NotSup.Des3', {
              deliveryOption: translatedDelivery,
              country,
              currency: receiverCurrencyCode,
            });

      return {
        iconName: 'Info',
        titleKey: { key: titleKey },
        subTitleKey: message,
      };
    }

    return null;
  }, [mtoBlockErrorCode, countryCode, deliveryOption, receiverCurrencyCode, t]);

  // ============================================================================
  // Reset Handler
  // ============================================================================
  const resetTransferFeeState = useCallback(() => {
    setValues?.(buildTransferFeeResetState(fromSAR));
  }, [setValues, fromSAR]);

  // ============================================================================
  // Return Values (memoized)
  // ============================================================================
  return useMemo(
    () => ({
      // Navigation
      onNext,
      onTransferNow,
      onDone,

      // Fee toggle
      includeFeesAndVatOnSender,
      onToggleIncludeFees,

      // Display values
      accountHolderName,
      receiverCurrency: receiverCurrencyCode,
      amount,
      countryCode,
      deliveryOption,
      headerSubtitle,
      receiverAmountAndCurrency,
      senderDebitAmount,
      sarDisplayAmount,
      receiverDisplayAmount,
      fromSAR,

      // Transfer details
      exchangeRate,
      fees,
      vat,

      // Validation
      isNextDisabled,
      isLoading: false,

      // Mode flags
      isEstimatorMode,
      hasSelectedMTO,
      vCashContent: selectableVCashContent,

      // Reset handler
      resetTransferFeeState,

      // Country / service block
      blockErrorViewProps,
    }),
    [
      // Navigation
      onNext,
      onTransferNow,
      onDone,

      // Fee toggle
      includeFeesAndVatOnSender,
      onToggleIncludeFees,

      // Display values
      accountHolderName,
      receiverCurrencyCode,
      amount,
      countryCode,
      deliveryOption,
      headerSubtitle,
      receiverAmountAndCurrency,
      senderDebitAmount,
      sarDisplayAmount,
      receiverDisplayAmount,
      fromSAR,

      // Transfer details
      exchangeRate,
      fees,
      vat,

      // Validation
      isNextDisabled,

      // Mode flags
      isEstimatorMode,
      hasSelectedMTO,
      selectableVCashContent,

      // Reset handler
      resetTransferFeeState,

      // Country / service block
      blockErrorViewProps,
    ]
  );
};
