import { useCallback, useMemo } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import { getUserVirtualIBAN } from 'urpay/redux/redux.selectors';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import type { DrahimTransferFeeResource } from '../../../../api/drahim.types';

const useTopupConfirmationController = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const amount = Number(route.params?.amount) || 0;
  const fees: DrahimTransferFeeResource[] = route.params?.fees ?? [];
  const portfolioName: string = route.params?.portfolioName ?? '';
  const iban: string = useSelector(getUserVirtualIBAN) ?? '';

  const amountDetailsData = useMemo(() => {
    const fee = fees[0];
    return [
      { id: 'purchase', title: { key: 'neopWallet&Vas.TopUp.Label5' }, amount: fee?.amount?.value ?? amount },
      ...[
        { id: 'fee', title: { key: 'transfer.fee' }, amount: fee?.feeAmount?.value ?? 0 },
        { id: 'vat', title: { key: 'transfer.vat' }, amount: fee?.vatAmount?.value ?? 0 },
      ].filter((item) => item.amount > 0),
    ];
  }, [fees, amount]);

  const maskedIban = useMemo(() => (iban ? `${iban.slice(0, 5)}*****${iban.slice(-3)}` : ''), [iban]);

  const onConfirm = useCallback(() => {
    navigation.navigate(PrivateRoutes.DRAHIM.TOPUP_VERIFICATION, {
      amount,
      accountIban: route.params?.accountIban,
    });
  }, [navigation, amount, route.params?.accountIban]);

  return {
    maskedIban,
    portfolioName,
    amount,
    amountDetailsData,
    fees,
    onConfirm,
  };
};

export default useTopupConfirmationController;
