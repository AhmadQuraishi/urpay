import * as React from 'react';
import {
  useNavigation,
  useRoute,
  RouteProp,
  StackActions,
} from '@react-navigation/core';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {SetToast} from 'urpay/redux/redux.actions';
import {useDispatch, useSelector} from 'react-redux';
import API from 'src/api';
import {Util} from 'urpay/utils';
import {getUserWallets} from 'urpay/redux/redux.selectors';

export type LocalTransferOtpParams = {
  amount?: number;
  purpose?: string;
  note?: string;
  feesPayer?: boolean;
  bankName?: string;
  iban?: string;
  beneficiaryName?: string;
  fullName?: string;
  beneficiaryAccount?: string;
  beneficiaryId?: string;
  bankCode?: string;
  isIPS?: boolean;
};

export const useController = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const route =
    useRoute<RouteProp<Record<string, LocalTransferOtpParams>, string>>();
  const userWallets = useSelector(getUserWallets);

  const params = React.useMemo(
    () => (route.params || {}) as LocalTransferOtpParams,
    [route.params]
  );

  const purpose =
    Util.Constants.OTP_GENERATION_PURPOSE.LOCAL_BENEFICIARY_TRANSFER;
  const formattedAmount = Util.Functions.MoneyFormat(
    Number(params.amount ?? 0)
  );

  const dateTime = React.useMemo(
    () => new Date().toISOString().split('T').join(' ').substring(0, 19),
    []
  );

  const otpParams = React.useMemo(
    () => ({
      sourceWalletNumber: userWallets?.[0]?.id,
      targetAdhocBeneficiaryIBAN: params.iban,
      AMOUNT: Number(params.amount ?? 0).toString(),
      DATE_TIME: dateTime,
    }),
    [userWallets, params.iban, params.amount, dateTime]
  );

  const handleSuccess = React.useCallback(
    (txnRef?: string) => {
      const referenceNumber = txnRef || `${Date.now()}`;
      const fullName = params.fullName || params.beneficiaryName;
      navigation.dispatch(StackActions.popToTop());
      (navigation as any).navigate(
        PrivateRoutes.TRANSFERS.LOCAL_TRANSFER.SUCCESS,
        {
          ...params,
          referenceNumber,
          amount: params.amount,
          fullName,
        }
      );
    },
    [navigation, params]
  );

  const nonIpsExecute = React.useCallback(async () => {
    const execRes = await (API as any).API_Calls.Transfers.walletToBankExecute({
      amount: Number(params.amount ?? 0),
      currency: 'SAR',
      beneficiaryId: params.beneficiaryId,
      sourceWalletNumber: userWallets?.[0]?.id,
      transactionRequestType:
        Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_SARIE,
      transactionPurpose: params.purpose ?? '005',
      transactionDescription: params.note,
    });

    if (execRes?.withError) {
      dispatch(SetToast(API.getErrorMessage(execRes.errorCode), 'danger'));
      return;
    }

    handleSuccess(execRes?.body?.txnRef);
  }, [dispatch, params, userWallets, handleSuccess]);

  const ipsExecute = React.useCallback(async () => {
    const execRes = await (
      API as any
    ).API_Calls.Transfers.ipsWalletToBankExecute({
      amount: Number(params.amount ?? 0),
      currency: 'SAR',
      beneficiaryId: params.beneficiaryId,
      sourceWalletNumber: userWallets?.[0]?.id,
      transactionPurpose: params.purpose ?? '005',
      transactionDescription: params.note,
    });

    if (execRes?.withError) {
      dispatch(SetToast(API.getErrorMessage(execRes.errorCode), 'danger'));
      return;
    }

    handleSuccess(execRes?.body?.txnRef);
  }, [dispatch, params, userWallets, handleSuccess]);

  const onCompleteOTP = React.useCallback(async () => {
    try {
      if (params.isIPS) {
        await ipsExecute();
      } else {
        await nonIpsExecute();
      }
    } catch (e: any) {
      dispatch(SetToast(API.getErrorMessage(e?.errorCode, e), 'danger'));
    }
  }, [dispatch, params.isIPS, ipsExecute, nonIpsExecute]);

  return {
    onCompleteOTP,
    purpose,
    params: otpParams,
    formattedAmount,
  };
};

export default useController;
