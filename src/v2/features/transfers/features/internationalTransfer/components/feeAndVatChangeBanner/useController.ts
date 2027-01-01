import {useEffect, useState} from 'react';
import {useInternationalTransferContext} from '../../context/useInternationalTransferContext';
import {
  computeRateAndFeeChangeTypes,
  getFeeAndVatBannerConfig,
  RateChangeType,
} from '../../utils/feeAndVatChangeUtils';
import {LabelTranslationType} from 'src/v2/components/atoms/text';
import {TransferJourneyMode} from '../../types';

export interface IFxFeeChangeBannerController {
  rateChangeType: RateChangeType;
  feeChangeType: RateChangeType;
  shouldShow: boolean;
  bannerMessage: LabelTranslationType | null;
  isSuccessBanner: boolean;
}

export const useController = (): IFxFeeChangeBannerController => {
  const context = useInternationalTransferContext();
  const [rateChangeType, setRateChangeType] = useState<RateChangeType>(
    RateChangeType.NONE
  );
  const [feeChangeType, setFeeChangeType] = useState<RateChangeType>(
    RateChangeType.NONE
  );

  useEffect(() => {
    const validateResponse = context?.states?.validateResponse;
    if (!validateResponse) {
      return;
    }

    const effectiveValidateResponse = validateResponse as any;

    // Baseline from selectedMTO (TransferFee / Price Estimator)
    const selectedMTO = context?.states?.selectedMTO;
    const baselineExchangeRate =
      typeof selectedMTO?.exchangeRate === 'number'
        ? selectedMTO.exchangeRate
        : Number(selectedMTO?.exchangeRate) || undefined;
    const baselineFees =
      typeof selectedMTO?.MTOFees === 'number'
        ? selectedMTO.MTOFees
        : Number(selectedMTO?.MTOFees) || undefined;

    if (baselineExchangeRate == null && baselineFees == null) {
      return;
    }

    const currentExchangeRate =
      typeof context?.states?.exchangeRate === 'number'
        ? context.states.exchangeRate
        : effectiveValidateResponse.exchangeRate;

    const currentFeesRaw =
      typeof context?.states?.fees === 'number'
        ? context.states.fees
        : ((effectiveValidateResponse.fees as number | undefined) ?? 0);
    const currentVatRaw =
      typeof context?.states?.vat === 'number'
        ? context.states.vat
        : ((effectiveValidateResponse.vat as number | undefined) ?? 0);
    const currentFeesTotal = currentFeesRaw + currentVatRaw;

    const {rateChangeType, feeChangeType} = computeRateAndFeeChangeTypes({
      baselineExchangeRate,
      baselineFees,
      currentExchangeRate:
        typeof currentExchangeRate === 'number'
          ? currentExchangeRate
          : undefined,
      currentFees:
        typeof currentFeesTotal === 'number' ? currentFeesTotal : undefined,
    });

    setRateChangeType(rateChangeType);
    setFeeChangeType(feeChangeType);
  }, [
    context,
    context?.states?.validateResponse,
    context?.states?.exchangeRate,
    context?.states?.fees,
    context?.states?.vat,
  ]);

  const isEstimatorMode =
    context?.states?.journeyMode === TransferJourneyMode.ESTIMATOR;

  const baseShouldShow = !(
    rateChangeType === RateChangeType.NONE &&
    feeChangeType === RateChangeType.NONE
  );

  // Map change types to banner message + style
  const {messageKey, isSuccess} = getFeeAndVatBannerConfig(
    rateChangeType,
    feeChangeType
  );
  const bannerMessage: LabelTranslationType | null = messageKey
    ? {key: messageKey}
    : null;
  const isSuccessBanner = isSuccess;

  const shouldShow = isEstimatorMode && baseShouldShow;

  return {
    rateChangeType,
    feeChangeType,
    shouldShow,
    bannerMessage: {key: 'neopRemitt.Fees&Vat.Hint1'},
    isSuccessBanner,
  };
};
