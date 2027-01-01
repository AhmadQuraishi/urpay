import {useEffect} from 'react';
import {useInternationalTransferContext} from '../context/useInternationalTransferContext';
import {TransferJourneyMode} from '../types';
import {isValidAmount, normalizeAmount} from '../utils/amountCalculations';
import {mtoFactory} from 'src/v2/features/transfers/business/factories';
import {useSelector} from 'react-redux';
import {getUserWallets} from 'urpay/redux/redux.selectors';

/**
 * Wallet International: run price estimator via adapter for the MTO in context
 * and populate selectedMTO / transfer amounts so everything works like normal flows.
 *
 * This hook is side-effect only; it doesn't return anything.
 * Use it in TransferFee screen when you need Wallet International behavior.
 */
export const useGlobalWalletEstimate = (): void => {
  const context = useInternationalTransferContext();
  const states = context?.states;
  const setValues = context?.setValues;
  const setLoading = context?.setLoading;

  const userWallets = useSelector(getUserWallets);
  const walletNumber = userWallets?.[0]?.id as string | undefined;

  const journeyMode = states?.journeyMode;
  const isGlobalWalletMode =
    journeyMode === TransferJourneyMode.GLOBAL_WALLET;

  const amount = states?.amount;
  const fromSAR = states?.fromSAR ?? true;
  const receiverCurrency = states?.receiverCurrency?.currencyIso3Code;
  const countryCode = states?.receiverCountry?.countryCode;
  const deliveryOption = states?.deliveryOption;
  const beneficiaryDetails = states?.beneficiaryDetails;

  const mtoId = states?.selectedMtoId;
  const selectedMTO = states?.selectedMTO;

  useEffect(() => {
    if (!isGlobalWalletMode) return;
    if (!mtoId) return;
    if (!isValidAmount(amount)) return;
    if (!receiverCurrency || !countryCode || !deliveryOption) return;

    // If selectedMTO already populated (e.g. from re-transfer), don't override
    if (selectedMTO) return;

    let cancelled = false;

    const runEstimate = async () => {
      try {
        setLoading?.(true);
        const adapter = mtoFactory.getAdapter(mtoId);
        const amountStr = normalizeAmount(amount);
        const parsedAmount = parseFloat(amountStr || '0');

        const estimateResult = await adapter.estimatePrice({
          receiveCountry: countryCode,
          deliveryOption,
          receiveCurrency: receiverCurrency,
          sendAmount: fromSAR ? parsedAmount : undefined,
          receiveAmount: fromSAR ? undefined : parsedAmount,
          walletNumber,
          beneficiaryId: beneficiaryDetails?.beneficiaryId,
        });

        if (cancelled) return;

        const meta = {
          sendAmount: estimateResult.sendAmount || 0,
          sendAmountIncludeFeesAndVat:
            estimateResult.sendAmountIncludeFeesAndVat || 0,
          receiveAmount: estimateResult.receiveAmount || 0,
          receiveAmountIncludeFeesAndVat:
            estimateResult.receiveAmountIncludeFeesAndVat || 0,
          exchangeRate: Number(estimateResult.exchangeRate || 0) || 0,
          fee: estimateResult.fee || 0,
          vat: estimateResult.vat || 0,
        };

        const totalFees = meta.fee + meta.vat;

        setValues?.({
          selectedMtoId: mtoId,
          selectedMTO: {
            MTOName: mtoId,
            MTOFees: totalFees,
            exchangeRate: meta.exchangeRate,
            sendAmount: meta.sendAmount,
            sendAmountIncludeFeesAndVat: meta.sendAmountIncludeFeesAndVat,
            receiveAmount: meta.receiveAmount,
            receiveAmountIncludeFeesAndVat: meta.receiveAmountIncludeFeesAndVat,
          },
          sendAmount: meta.sendAmount,
          sendAmountIncludeFeesAndVat: meta.sendAmountIncludeFeesAndVat,
          receiveAmount: meta.receiveAmount,
          receiveAmountIncludeFeesAndVat: meta.receiveAmountIncludeFeesAndVat,
          exchangeRate: meta.exchangeRate,
          fees: meta.fee,
          vat: meta.vat,
        });
      } catch (e) {
        // On error, we keep state as-is; validation will handle errors later.
        console.error('WalletInternational: estimatePrice failed', e);
      } finally {
        setLoading?.(false);
      }
    };

    runEstimate();

    return () => {
      cancelled = true;
    };
  }, [
    isGlobalWalletMode,
    mtoId,
    amount,
    fromSAR,
    receiverCurrency,
    countryCode,
    deliveryOption,
    walletNumber,
    beneficiaryDetails?.beneficiaryId,
    selectedMTO,
  ]);
};
