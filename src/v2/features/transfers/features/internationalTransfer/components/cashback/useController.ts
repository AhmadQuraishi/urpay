import {useEffect, useMemo, useState} from 'react';
import {isEmpty, groupBy} from 'lodash';
import API from 'urpay/api';
import {useInternationalTransferContext} from '../../context/useInternationalTransferContext';
import {TransferJourneyMode} from '../../types';
import {INTERNATIONAL_TRANSFER_CONSTANTS} from '../../constants';
import {getAllTransactionRequestTypesForCashback} from '../../utils/cashbackUtils';

export interface ICashbackSlab {
  minimumTransferSlabAmount: number;
  minimumSlab: number;
  maximumSlab: number;
  isPercentCashback: boolean;
  cashbackPercentage?: number;
  transactionRequestType: string[];
  cashbackValue: string;
}

export interface ICashbackController {
  // State
  cashbackResponse: any;
  loading: boolean;

  // Derived values
  parsedData: ICashbackSlab[];
  achievedCashback: ICashbackSlab | undefined;
  amountCashback: string | undefined;
  isPercentCashback: boolean | undefined;
  cashbackPercentage: number | undefined;
}

export const useController = (): ICashbackController => {
  const context = useInternationalTransferContext();

  // State
  const [cashbackResponse, setCashBackResponse] = useState<any>();
  const [loading, setLoading] = useState(false);
  const [exchangeRate, setExchangeRate] = useState(1);

  // Extract context values
  const amount = context?.states?.amount || '';
  const fromSAR = context?.states?.fromSAR ?? true;
  const receiverCurrency =
    context?.states?.receiverCurrency?.currencyIso3Code || 'USD';
  const selectedMtoId = context?.states?.selectedMtoId;
  const countryCode =
    context?.states?.receiverCountry?.countryCode ||
    context?.states?.beneficiaryDetails?.countryCode;
  const deliveryOption = context?.states?.deliveryOption;
  const journeyMode = context?.states?.journeyMode;

  // Derived context values
  const currency = useMemo(
    () =>
      fromSAR
        ? INTERNATIONAL_TRANSFER_CONSTANTS.defaultCurrencySAR
        : receiverCurrency || 'USD',
    [fromSAR, receiverCurrency]
  );

  const isGlobalWalletMode =
    journeyMode === TransferJourneyMode.GLOBAL_WALLET;

  // Calculate amount in SAR (for cashback calculations)
  const amountSAR = useMemo(() => {
    const amountNumber = parseFloat(isEmpty(amount) ? '0' : amount);
    return exchangeRate === 1 ? amountNumber : amountNumber / exchangeRate;
  }, [amount, exchangeRate]);

  // Parse and group cashback data
  const parsedData = useMemo(() => {
    const arrayCashBack = cashbackResponse?.cashbacks ?? [];

    const mapped = arrayCashBack.map((v: any) => {
      // Ensure transactionRequestType is always an array
      const transactionTypes = Array.isArray(v.transactionRequestType)
        ? v.transactionRequestType
        : v.transactionRequestType
          ? [v.transactionRequestType]
          : [];

      return {
        minimumTransferSlabAmount: v.minimumTransferSlabAmount,
        minimumSlab: v.minimumTransferSlabAmount || 1,
        maximumSlab: v.maximumTransferSlabAmount,
        isPercentCashback: !!v.cashbackPercentage,
        cashbackPercentage: v.cashbackPercentage,
        transactionRequestType: transactionTypes,
        cashbackValue: (v.cashbackPercentage
          ? Math.min(
              (v.cashbackPercentage / 100) * amountSAR,
              v.capMaximumLimit ?? 0
            )
          : v.cashbackAmount.value
        ).toFixed(2),
      };
    });

    // Group by cashback value and slab ranges
    const grouped = groupBy(
      mapped,
      (v: ICashbackSlab) => v.cashbackValue + v.minimumSlab + v.maximumSlab
    );

    // Reduce grouped items to merge transaction types
    const keys = Object.keys(grouped);
    const reduced = (v: string) =>
      grouped[v].reduce(
        (p: ICashbackSlab, c: ICashbackSlab) => {
          return {
            ...p,
            ...c,
            transactionRequestType: [
              ...p.transactionRequestType,
              ...c.transactionRequestType,
            ],
          };
        },
        {transactionRequestType: []} as unknown as ICashbackSlab
      );

    return keys.map(reduced);
  }, [cashbackResponse, amountSAR]);

  // Find achieved cashback based on amount
  const achievedCashback = useMemo(() => {
    if (!parsedData || parsedData.length === 0) {
      return undefined;
    }

    const sorted = [...parsedData].sort(
      (a, b) => a.minimumSlab - b.minimumSlab
    );

    // Find last item where amountSAR >= minimumSlab (reverse iteration)
    for (let i = sorted.length - 1; i >= 0; i--) {
      if (amountSAR >= sorted[i].minimumSlab) {
        return sorted[i];
      }
    }

    return undefined;
  }, [parsedData, amountSAR]);

  // Get maximum cashback amount and type
  const [amountCashback, isPercentCashback, cashbackPercentage] =
    useMemo(() => {
      const found = parsedData?.reduce(
        (p: ICashbackSlab, c: ICashbackSlab) =>
          Number(c.cashbackValue) > Number(p.cashbackValue) ? c : p,
        {cashbackValue: '0'} as ICashbackSlab
      );
      return [
        found?.cashbackValue,
        found?.isPercentCashback,
        found?.cashbackPercentage,
      ];
    }, [parsedData]);

  // Fetch exchange rate if currency is not SAR
  useEffect(() => {
    const timeoutId = setTimeout(async () => {
      if (currency === 'SAR' || currency === '﷼') {
        setExchangeRate(1);
        return;
      }

      if (!countryCode || !deliveryOption) {
        return;
      }

      try {
        setLoading(true);
        const response = await API.API_Calls.MoneyGram.estimatePriceV2({
          receiveCountry: countryCode,
          deliveryOption: deliveryOption,
          receiveCurrency:
            currency === 'SAR' || currency === '﷼'
              ? receiverCurrency
              : currency,
          sendAmount: 1,
          promoCode: '',
        });

        if (response.withError === true) {
          return;
        }

        setExchangeRate(response.body.validExchangeRate);
      } catch (e) {
        // Silently fail - exchange rate will default to 1
      } finally {
        setLoading(false);
      }
    }, 0);

    return () => clearTimeout(timeoutId);
  }, [currency, countryCode, deliveryOption, receiverCurrency]);

  // Fetch cashback data
  useEffect(() => {
    (async function () {
      try {
        // Build MTO parameter: use selectedMtoId if available, otherwise use all MTOs
        // The API accepts MTO IDs directly, so we can use selectedMtoId as-is
        const mtoParam = selectedMtoId
          ? selectedMtoId
          : getAllTransactionRequestTypesForCashback();

        const response =
          await API.API_Calls.Transfers.getCashbackListInquiry(mtoParam);

        if (!response.withError) {
          setCashBackResponse(response.body);
        }
      } catch (e) {
        // Silently fail - cashback data will be empty
      }
    })();
  }, [selectedMtoId]);

  return {
    // State
    cashbackResponse,
    loading,

    // Derived values
    parsedData,
    achievedCashback,
    amountCashback,
    isPercentCashback,
    cashbackPercentage,
  };
};
