import * as React from 'react';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/core';
import { useSelector } from 'react-redux';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import { getUserConsumerName } from 'src/redux/redux.selectors';
import { Util } from 'urpay/utils/index';
import { t } from 'i18next';

export type LocalTransferSuccessParams = {
  referenceNumber?: string;
  amount?: number;
  beneficiaryName?: string;
  fullName?: string;
  iban?: string;
  bankName?: string;
  bankCode?: string;
};

export const useController = () => {
  const navigation = useNavigation();
  const route =
    useRoute<RouteProp<Record<string, LocalTransferSuccessParams>, string>>();
  const consumerName = useSelector(getUserConsumerName);
  const modalRef = React.useRef<any>(null);

  const params = React.useMemo(
    () => (route.params || {}) as LocalTransferSuccessParams,
    [route.params]
  );

  const transactionDate = React.useMemo(
    () => Util.Functions.DateTimeFormat(new Date(), true),
    []
  );

  const shareText = React.useCallback(() => {
    try {
      const amountFormatted =
        Util.Functions.MoneyFormat(params?.amount ?? 0) +
        ' ' +
        t('general.currencies.sar');
      const message = Util.Functions.ShareTransaction({
        date: transactionDate,
        name: consumerName ?? '',
        type: t('general.transactionRequestType.LOCAL_ACCOUNT'),
        amount: amountFormatted,
        reference: params.referenceNumber ?? '',
      });
      Util.Functions.Share(message);
    } catch (_) {
      // no-op
    }
  }, [params, transactionDate, consumerName]);

  const shareReceipt = React.useCallback(() => {
    modalRef.current?.open();
  }, []);


   const onDone = React.useCallback(() => {
      try {
        setTimeout(() => {
          (navigation as any).navigate(PrivateRoutes.MAIN_TABS.TRANSFER);
        }, 100);
      } catch (error) {
        (navigation as any).navigate(PrivateRoutes.MAIN_TABS.TRANSFER);
      }
    }, [navigation]);

  const displayName = params.fullName || params.beneficiaryName || '-';
  const referenceNumber = params.referenceNumber || '-';
  const amount = params.amount ?? 0;
  const bankName = params.bankName;
  const iban = params.iban;
  const bankCode = params.bankCode;

  return {
    params,
    shareReceipt,
    shareText,
    onDone,
    displayName,
    referenceNumber,
    amount,
    bankName,
    iban,
    bankCode,
    modalRef,
  };
};

export default useController;
