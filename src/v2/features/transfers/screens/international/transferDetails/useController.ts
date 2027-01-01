import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {useDispatch} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import API from 'urpay/api';
import {transferService} from 'src/v2/features/transfers/business';
import type {
  ICurrency,
  IDeliveryOption,
} from 'src/v2/features/transfers/business/types';

interface ICountry {
  countryCode: string;
  countryName?: string;
  countryNameEn?: string;
}

interface ITransferDetailsControllerProps {
  selectedCountry?: ICountry;
  selectedDeliveryOption?: string;
}

const useController = ({
  selectedCountry,
  selectedDeliveryOption,
}: ITransferDetailsControllerProps) => {
  const dispatch = useDispatch();
  const countryCode = selectedCountry?.countryCode;
  const [deliveryOptions, setDeliveryOptions] = useState<IDeliveryOption[]>([]);
  const [currencies, setCurrencies] = useState<ICurrency[]>([]);
  const [deliveryOptionsCountryCode, setDeliveryOptionsCountryCode] =
    useState<string>();
  const [currenciesCountryCode, setCurrenciesCountryCode] = useState<string>();
  const [currenciesDeliveryOption, setCurrenciesDeliveryOption] =
    useState<string>();
  const [isLoadingDeliveryOptions, setIsLoadingDeliveryOptions] =
    useState(false);
  const [isLoadingCurrencies, setIsLoadingCurrencies] = useState(false);
  const deliveryRequestId = useRef(0);
  const currencyRequestId = useRef(0);
  const isLoading = useMemo(
    () => isLoadingCurrencies || isLoadingDeliveryOptions,
    [isLoadingCurrencies, isLoadingDeliveryOptions],
  );
  const currentCurrencies = useMemo(
    () =>
      currenciesCountryCode === countryCode &&
      currenciesDeliveryOption === selectedDeliveryOption
        ? currencies
        : [],
    [
      currencies,
      currenciesCountryCode,
      currenciesDeliveryOption,
      countryCode,
      selectedDeliveryOption,
    ],
  );

  const reportError = useCallback(
    (error: unknown) => {
      const errorCode =
        error &&
        typeof error === 'object' &&
        'errorCode' in error &&
        typeof error.errorCode === 'string'
          ? error.errorCode
          : 'UNKNOWN_ERROR';
      dispatch(SetToast(API.getErrorMessage(errorCode, error), 'danger'));
    },
    [dispatch],
  );

  const fetchDeliveryOptions = useCallback(async () => {
    const requestId = ++deliveryRequestId.current;
    if (!countryCode) {
      setDeliveryOptions([]);
      setDeliveryOptionsCountryCode(undefined);
      setIsLoadingDeliveryOptions(false);
      return;
    }

    setDeliveryOptions([]);
    setDeliveryOptionsCountryCode(undefined);
    setIsLoadingDeliveryOptions(true);
    try {
      const options = await transferService.getDeliveryOptions({
        receiverCountry: {countryCode},
      });
      if (requestId === deliveryRequestId.current) {
        setDeliveryOptions(options);
        setDeliveryOptionsCountryCode(countryCode);
      }
    } catch (error) {
      if (requestId === deliveryRequestId.current) {
        setDeliveryOptionsCountryCode(undefined);
        reportError(error);
      }
    } finally {
      if (requestId === deliveryRequestId.current) {
        setIsLoadingDeliveryOptions(false);
      }
    }
  }, [countryCode, reportError]);

  useEffect(() => {
    void fetchDeliveryOptions();
    return () => {
      deliveryRequestId.current += 1;
    };
  }, [fetchDeliveryOptions]);

  const fetchCurrencies = useCallback(async () => {
    const requestId = ++currencyRequestId.current;
    if (!countryCode || !selectedDeliveryOption) {
      setCurrencies([]);
      setCurrenciesCountryCode(undefined);
      setCurrenciesDeliveryOption(undefined);
      setIsLoadingCurrencies(false);
      return;
    }

    setCurrencies([]);
    setCurrenciesCountryCode(undefined);
    setCurrenciesDeliveryOption(undefined);
    setIsLoadingCurrencies(true);
    try {
      const availableCurrencies = await transferService.getCurrencies({
        receiverCountry: {countryCode},
        deliveryOption: selectedDeliveryOption,
      });
      if (requestId === currencyRequestId.current) {
        setCurrencies(availableCurrencies);
        setCurrenciesCountryCode(countryCode);
        setCurrenciesDeliveryOption(selectedDeliveryOption);
      }
    } catch (error) {
      if (requestId === currencyRequestId.current) {
        setCurrenciesCountryCode(undefined);
        setCurrenciesDeliveryOption(undefined);
        reportError(error);
      }
    } finally {
      if (requestId === currencyRequestId.current) {
        setIsLoadingCurrencies(false);
      }
    }
  }, [countryCode, reportError, selectedDeliveryOption]);

  useEffect(() => {
    void fetchCurrencies();
    return () => {
      currencyRequestId.current += 1;
    };
  }, [fetchCurrencies]);

  return {
    currencies: currentCurrencies,
    deliveryOptions,
    deliveryOptionsCountryCode,
    currenciesDeliveryOption,
    isLoadingCurrencies,
    isLoadingDeliveryOptions,
    isLoading,
  };
};

export default useController;
