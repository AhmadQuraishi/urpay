import React, {useCallback, useEffect, useMemo} from 'react';
import CellView from 'src/v2/components/molecules/cellView';
import Loader from 'src/v2/components/atoms/loader';
import { PageSpace } from 'src/v2/components/molecules/pageSpace';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import Text from 'src/v2/components/atoms/text';
import { useStyle } from 'src/Theme/useStyle';
import type {
  ICurrency,
  IDeliveryOption,
} from 'src/v2/features/transfers/business/types';
import styles from './styles';
import useController from './useController';

interface ICountry {
  countryCode: string;
  countryName?: string;
  countryNameEn?: string;
}

export interface ITransferDetailsProps {
  selectedCountry?: ICountry;
  selectedDeliveryOption?: string;
  selectedCurrency?: { currencyIso3Code: string };
  onSelectDeliveryOption: (deliveryOption: string) => void;
  onSelectCurrency: (currency?: { currencyIso3Code: string }) => void;
  onContinue: () => void;
}

const TransferDetails: React.FC<ITransferDetailsProps> = ({
  selectedCountry,
  selectedDeliveryOption,
  selectedCurrency,
  onSelectDeliveryOption,
  onSelectCurrency,
  onContinue,
}) => {
  const viewStyle = useStyle(styles);
  const {
    currencies,
    deliveryOptions,
    deliveryOptionsCountryCode,
    currenciesDeliveryOption,
    isLoading,
    isLoadingCurrencies,
    isLoadingDeliveryOptions,
  } = useController({ selectedCountry, selectedDeliveryOption });

  const currentDeliveryOptions = useMemo(
    () =>
      deliveryOptionsCountryCode === selectedCountry?.countryCode
        ? deliveryOptions
        : [],
    [deliveryOptions, deliveryOptionsCountryCode, selectedCountry?.countryCode]
  );
  const currentCurrencies = useMemo(
    () =>
      currenciesDeliveryOption === selectedDeliveryOption
        ? currencies
        : [],
    [currencies, currenciesDeliveryOption, selectedDeliveryOption]
  );

  const handleSelectDeliveryOption = useCallback(
    (deliveryOption: string) => {
      onSelectDeliveryOption(deliveryOption);
    },
    [onSelectDeliveryOption]
  );

  const handleSelectCurrency = useCallback(
    (currencyCode: string) => {
      onSelectCurrency({ currencyIso3Code: currencyCode });
    },
    [onSelectCurrency]
  );

  const isSelectedCurrencyAvailable = useMemo(
    () =>
      currentCurrencies.some(
        (currency) =>
          currency.currencyIso3Code === selectedCurrency?.currencyIso3Code
      ),
    [currentCurrencies, selectedCurrency?.currencyIso3Code]
  );

  const isSelectedDeliveryOptionAvailable = useMemo(
    () =>
      currentDeliveryOptions.some(
        (option) => option.value === selectedDeliveryOption
      ),
    [currentDeliveryOptions, selectedDeliveryOption]
  );

  useEffect(() => {
    if (
      currentDeliveryOptions.length === 1 &&
      selectedDeliveryOption !== currentDeliveryOptions[0].value
    ) {
      onSelectDeliveryOption(currentDeliveryOptions[0].value);
    }
  }, [currentDeliveryOptions, onSelectDeliveryOption, selectedDeliveryOption]);

  useEffect(() => {
    if (
      currentCurrencies.length === 1 &&
      selectedCurrency?.currencyIso3Code !==
        currentCurrencies[0].currencyIso3Code
    ) {
      onSelectCurrency({
        currencyIso3Code: currentCurrencies[0].currencyIso3Code,
      });
    }
  }, [currentCurrencies, onSelectCurrency, selectedCurrency?.currencyIso3Code]);

  const deliveryOptionRows = useMemo(
    () =>
      currentDeliveryOptions.map((option: IDeliveryOption) => (
        <React.Fragment key={option.value}>
          <CellView
            id={option.value}
            title={option.label}
            radioButtonProps={{
              id: option.value,
              selected: selectedDeliveryOption === option.value,
              onSelect: handleSelectDeliveryOption,
            }}
          />
          <PageSpace />
        </React.Fragment>
      )),
    [
      currentDeliveryOptions,
      handleSelectDeliveryOption,
      selectedDeliveryOption,
    ]
  );

  const currencyRows = useMemo(
    () =>
      currentCurrencies.map((currency: ICurrency) => (
        <React.Fragment key={currency.currencyIso3Code}>
          <CellView
            id={currency.currencyIso3Code}
            title={`${currency.currencyName}`}
            radioButtonProps={{
              id: currency.currencyIso3Code,
              selected:
                selectedCurrency?.currencyIso3Code ===
                currency.currencyIso3Code,
              onSelect: handleSelectCurrency,
            }}
          />
          <PageSpace />
        </React.Fragment>
      )),
    [currentCurrencies, handleSelectCurrency, selectedCurrency?.currencyIso3Code]
  );

  const countryName = useMemo(
    () =>
      selectedCountry?.countryNameEn ||
      selectedCountry?.countryName ||
      selectedCountry?.countryCode,
    [
      selectedCountry?.countryCode,
      selectedCountry?.countryName,
      selectedCountry?.countryNameEn,
    ]
  );

  const headerProps = useMemo(
    () => ({
      closeIndicator: 'BOTH' as const,
      headerLabel: { key: 'UrpayRemitt.TranDet.Title' },
      subTitleLabel: { key: 'UrpayRemitt.TranDet.Des' },
    }),
    []
  );

  const footerProps = useMemo(
    () => ({
      primaryButton: {
        label: { key: 'General.Next' },
        onPress: onContinue,
        disabled:
          !isSelectedDeliveryOptionAvailable ||
          !isSelectedCurrencyAvailable ||
          isLoading,
      },
    }),
    [
      isLoading,
      isSelectedDeliveryOptionAvailable,
      isSelectedCurrencyAvailable,
      onContinue,
      selectedCurrency?.currencyIso3Code,
      selectedDeliveryOption,
    ]
  );

  return (
    <ScreenWithScroll headerProps={headerProps} footerProps={footerProps}>
      <Text
        label={{ key: 'neop.BenifCount.Title1' }}
        textSize="S"
        style={viewStyle.sectionTitle}
      />
      <CellView
        id={selectedCountry?.countryCode || 'country'}
        title={countryName}
        flag={
          selectedCountry?.countryCode
            ? {
                countryIsoCode: selectedCountry.countryCode,
                type: 'flat',
                size: 32,
              }
            : undefined
        }
        cellViewStyle={viewStyle.countryField}
      />
      <PageSpace />

      <Text
        label={{ key: 'neop.BenifType.Title1' }}
        textSize="S"
        style={viewStyle.sectionTitle}
      />
      {isLoadingDeliveryOptions ? (
        <Loader size="small" />
      ) : deliveryOptionRows.length > 0 ? (
        deliveryOptionRows
      ) : (
        <Text
          label={{ key: 'neopRemitt.deliveryOptions.EmptyMessage' }}
          textSize="XS"
          style={viewStyle.emptyCurrencies}
        />
      )}

      {isSelectedDeliveryOptionAvailable ? (
        <>
          <Text
            label={{ key: 'neop.BeniCurrency.Title1' }}
            textSize="S"
            style={viewStyle.sectionTitle}
          />
          {isLoadingCurrencies ? (
            <Loader size="small" />
          ) : currencyRows.length > 0 ? (
            currencyRows
          ) : (
            <Text
              label={{ key: 'neopRemitt.currencies.EmptyMessage' }}
              textSize="XS"
              style={viewStyle.emptyCurrencies}
            />
          )}
        </>
      ) : null}
    </ScreenWithScroll>
  );
};

export default React.memo(TransferDetails);
