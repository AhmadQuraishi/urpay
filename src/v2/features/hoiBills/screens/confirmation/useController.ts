import {useCallback, useMemo} from 'react';

import {RouteProp, useNavigation, useRoute} from '@react-navigation/core';

import {Util} from 'src/util';
import {IKeyValViewProps} from 'src/v2/components/molecules/KeyValCellView';
import {
  HOIBillsNavigationProp,
  HOIBillsStackParamList,
} from 'src/v2/features/hoiBills/routes/types';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

const formatMoney = (value?: number, currency?: string) =>
  value == null
    ? '-'
    : `${Util.Functions.MoneyFormat(value, 2)} ${currency || ''}`.trim();

export const useHOIBillsConfirmationController = () => {
  const navigation = useNavigation<HOIBillsNavigationProp>();
  const route =
    useRoute<
      RouteProp<
        HOIBillsStackParamList,
        typeof PrivateRoutes.HOI_BILLS.CONFIRMATION
      >
    >();

  const {
    provider,
    product,
    country,
    accountInquiry,
    transactionRequiredFields,
  } = route.params;

  const {
    originalAmountDue,
    localAmountDue,
    conversionRate,
    fees,
    internalFees,
    totalLocalAmountDue,
  } = accountInquiry || {};

  const totalAmount = useMemo(
    () =>
      formatMoney(
        totalLocalAmountDue?.value,
        totalLocalAmountDue?.currency || 'SAR'
      ),
    [totalLocalAmountDue?.currency, totalLocalAmountDue?.value]
  );

  const currencyRows = useMemo(
    () =>
      [
        {
          id: '0',
          title: {key: 'IntBills.Confirmation.Label1'},
          subtitle: product.destinationCurrency || originalAmountDue?.currency,
        },
        {
          id: '1',
          title: {key: 'IntBills.Confirmation.Label2'},
          subtitle: product.currency || localAmountDue?.currency || 'SAR',
        },
      ] as IKeyValViewProps[],
    [localAmountDue?.currency, originalAmountDue?.currency, product]
  );

  const amountRows = useMemo(
    () =>
      [
        {
          title: {key: 'IntBills.Confirmation.Label3'},
          subtitle: `${formatMoney(
            originalAmountDue?.value,
            product.destinationCurrency || originalAmountDue?.currency
          )} - ${formatMoney(localAmountDue?.value, localAmountDue?.currency)}`,
        },
        {
          title: {key: 'IntBills.Confirmation.Label7'},
          subtitle: totalAmount,
        },
      ] as IKeyValViewProps[],
    [
      localAmountDue?.currency,
      localAmountDue?.value,
      originalAmountDue?.currency,
      originalAmountDue?.value,
      product.destinationCurrency,
      totalAmount,
    ]
  );

  const billRows = useMemo(
    () =>
      [
        {
          id: '0',
          title: {key: 'IntBills.Confirmation.Label5'},
          subtitle:
            `1 ${product.currency || localAmountDue?.currency || 'SAR'} = ${
              conversionRate || '-'
            } ${product.destinationCurrency || originalAmountDue?.currency || ''}`.trim(),
        },
        {
          id: '1',
          title: {key: 'IntBills.Confirmation.Label8'},
          subtitle: country.label,
        },
        {
          id: '2',
          title: {key: 'IntBills.Confirmation.Label10'},
          subtitle: provider.name,
        },
        {
          id: '3',
          title: {key: 'IntBills.Confirmation.Label9'},
          subtitle: product.serviceType || product.name,
        },
        {
          id: '4',
          title: {key: 'IntBills.Confirmation.Label11'},
          subtitle: product.paymentType || 'Partial Payment',
        },
        ...Object.entries(transactionRequiredFields || {}).map(
          ([key, value]) => ({
            id: key,
            title: key,
            subtitle: String(value),
          })
        ),
        {
          id: '5',
          title: {key: 'IntBills.Confirmation.Label6'},
          subtitle: formatMoney(
            Number(internalFees?.value || 0) + Number(fees?.value || 0),
            internalFees?.currency || fees?.currency || 'SAR'
          ),
        },
      ] as IKeyValViewProps[],
    [
      conversionRate,
      country.label,
      fees,
      internalFees,
      localAmountDue?.currency,
      originalAmountDue?.currency,
      product,
      provider.name,
      transactionRequiredFields,
    ]
  );

  const onConfirm = useCallback(() => {
    navigation.navigate(PrivateRoutes.HOI_BILLS.OTP, {
      ...route.params,
    });
  }, [navigation, route.params]);

  return {
    currencyRows,
    amountRows,
    billRows,
    onConfirm,
  };
};
