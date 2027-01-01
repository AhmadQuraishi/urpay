import * as React from 'react';
import { useNavigation, RouteProp, useRoute } from '@react-navigation/core';
import { useDispatch } from 'react-redux';
import { SetToast } from 'urpay/redux/redux.actions';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import { ARB_BANK_NAME } from 'src/container/transfer/utils/constants';

export type LocalTransferSharedParams = {
  amount?: number;
  purpose?: string;
  purposeIcon?: string;
  note?: string;
  feesPayer?: boolean;
  bankName?: string;
  iban?: string;
  beneficiaryName?: string;
  beneficiaryAccount?: string;
  transferFees?: number;
  vatRate?: number;
  // optionally provided from validation API
  vatAmount?: number;
  totalAmount?: number;
  bankCode?: string;
  isIPS?: boolean;
};

export const useController = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const route =
    useRoute<RouteProp<Record<string, LocalTransferSharedParams>, string>>();

  const params = React.useMemo(
    () => (route.params || {}) as LocalTransferSharedParams,
    [route.params]
  );

  const amount = params.amount ?? 0;
  const fees = params.transferFees ?? 35;
  const bankCode = params.bankCode;
  const isIPS = params.isIPS ?? false;
  const vatRate = params.vatRate ?? 0;
  // Prefer VAT amount provided by API response, fallback to calculation from rate
  const vat = Number(
    (typeof params.vatAmount === 'number'
      ? params.vatAmount
      : fees * vatRate
    ).toFixed(2)
  );

  const total = Number( amount + fees + vat
    ).toFixed(2)


  const handleCancelTransfer = React.useCallback(() => {
      (navigation as any).popToTop?.();
    }, [navigation]);

  const handleEditAmount = React.useCallback(() => {
    (navigation as any).popToTop?.();
  }, [navigation]);

  const handleEditPurpose = React.useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleEditBeneficiary = React.useCallback(() => {
    (navigation as any).navigate(PrivateRoutes.TRANSFERSDASHBOARD.TRANSFERS);
  }, [navigation]);

  const handleEditBank = React.useCallback(() => {
    (navigation as any).navigate(PrivateRoutes.TRANSFERSDASHBOARD.TRANSFERS);
  }, [navigation]);

  const handleEditIBAN = React.useCallback(() => {
    (navigation as any).navigate(PrivateRoutes.TRANSFERSDASHBOARD.TRANSFERS);
  }, [navigation]);

  const handleConfirm = React.useCallback(async () => {
    try {
      (navigation as any).navigate(
        PrivateRoutes.TRANSFERS.LOCAL_TRANSFER.OTP,
        params
      );
    } catch (error: any) {
      dispatch(SetToast(error?.message || 'Something went wrong', 'danger'));
    }
  }, [dispatch, navigation, params]);

  const isArb = React.useMemo(() => bankCode === ARB_BANK_NAME, [bankCode]);

  return {
    amount,
    purpose: params.purpose,
    purposeIcon: params.purposeIcon,
    note: params.note,
    feesPayer: params.feesPayer,
    bankName: params.bankName,
    iban: params.iban,
    beneficiaryName: params.beneficiaryName,
    beneficiaryAccount: params.beneficiaryAccount,
    bankCode,
    isIPS,
    isArb,
    fees,
    vatRate,
    vat,
    total,
    handleConfirm,
    handleEditAmount,
    handleEditPurpose,
    handleEditBeneficiary,
    handleEditBank,
    handleEditIBAN,
    handleCancelTransfer
  };
};

export default useController;
