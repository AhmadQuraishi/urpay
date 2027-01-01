import * as React from 'react';
import {useNavigation, useRoute, RouteProp} from '@react-navigation/core';
import {RadioGroupProps} from 'src/v2/components/organisms/radioGroup';
import {IScreenFooterProps} from 'src/v2/components/molecules/screenFooter';
import API from 'src/api';
import {Util} from 'urpay/utils';
import {useDispatch, useSelector} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import {getUserWallets} from 'urpay/redux/redux.selectors';
import {PrivateRoutes as PRV_Routes} from 'src/v2/routes/RoutesList';
import {useTranslation} from 'react-i18next';
import {
  TRANSFER_TYPES,
  useGetLastPurposeOfTransfer,
} from 'src/v2/features/transfers/hooks/useGetLastPurposeOfTransfer';

const PURPOSE_OPTIONS = [
  {
    label: {key: 'neopRemit.PorpTran.Option1'},
    value: '001',
    iconName: 'person-expenses',
  },
  {
    label: {key: 'neopRemit.PorpTran.Option2'},
    value: '002',
    iconName: 'RevampMedical',
  },
  {
    label: {key: 'neopRemitt.Purps.Option3'},
    value: '004',
    iconName: 'RevampLabor',
  },
  {
    label: {key: 'neopRemit.PorpTran.Option4'},
    value: '005',
    iconName: 'RevampPlane',
  },
];

export type PurposeSharedParams = {
  amount: number;
  contact?: any;
  mobile?: string;
  formattedMobile?: string;
  beneficiaryName?: string;
  editMode?: boolean;
  fromConfirm?: boolean;
  purpose?: string;
  purposeLabel?: string;
  purposeIcon?: string;
  note?: string;
};

export const useController = () => {
  const navigation = useNavigation<any>();
  const route =
    useRoute<RouteProp<Record<string, PurposeSharedParams>, string>>();
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const userWallets = useSelector(getUserWallets);

  const params = React.useMemo(
    () => (route.params || {}) as PurposeSharedParams,
    [route.params]
  );

  const [localPurpose, setLocalPurpose] = React.useState<string | undefined>(
    params.purpose
  );
  const [localNote, setLocalNote] = React.useState<string>(params.note || '');
  const [loading, setLoading] = React.useState<boolean>(false);

  const beneficiaryId = params.mobile;

  const commitPurpose = useGetLastPurposeOfTransfer({
    transferType: TRANSFER_TYPES.WALLET_TO_WALLET,
    beneficiaryId,
    purpose: localPurpose,
    onPrefill: setLocalPurpose,
  });

  // Get purpose label for selected value
  const getPurposeLabel = React.useCallback((value: string) => {
    const option = PURPOSE_OPTIONS.find((opt) => opt.value === value);
    return option ? option.label.key : '';
  }, []);

  const getPurposeIcon = React.useCallback((value?: string) => {
    if (!value) {
      return undefined;
    }
    return PURPOSE_OPTIONS.find((opt) => opt.value === value)?.iconName;
  }, []);

  const radioGroupProps: RadioGroupProps = React.useMemo(
    () => ({
      value: localPurpose ?? undefined,
      onValueChange: (val: string) => setLocalPurpose(val),
      options: PURPOSE_OPTIONS,
      size: 'large',
      showSelectionBackground: true,
      withRadius: true,
      radioPosition: 'end',
      skeleton: false,
    }),
    [localPurpose]
  );

  const footerProps: IScreenFooterProps = React.useMemo(
    () => ({
      primaryButton: {
        label: {key:'General.Next'},
        onPress: async () => {
          try {
            if (!params.amount || params.amount <= 0) {
              dispatch(SetToast(t('W2W.Amount.Validation.Invalid'), 'danger'));
              return;
            }

            setLoading(true);

            const sourceWalletNumber = userWallets?.[0]?.id;
            if (!sourceWalletNumber) {
              setLoading(false);
              dispatch(SetToast(t('W2W.Errors.WalletNotFound'), 'danger'));
              return;
            }

            const targetMobile = params.mobile;
            if (!targetMobile) {
              setLoading(false);
              dispatch(SetToast(t('W2W.Mobile.Validation.Required'), 'danger'));
              return;
            }

            const isURPay =
              params.contact?.isURPay || params.contact?.isUrpay || false;

            let txnFee = 0;
            let txnVat = 0;
            let feeCategory = '';
            let feePercentage = 0;
            let derivedVatRate = 0;

            if (isURPay) {
              const response = await (
                API as any
              ).API_Calls.Transfers.walletToMobileValidation({
                amt: Number(params.amount),
                currency: 'SAR',
                paymentType:
                  Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MOBILE,
                sourceWalletNum: sourceWalletNumber,
                targetMobileNum: targetMobile,
              });

              if (response?.withError) {
                setLoading(false);
                dispatch(
                  SetToast(API.getErrorMessage(response.errorCode), 'danger')
                );
                return;
              }

              const feeItem = response?.body?.[0];
              txnVat = feeItem?.vatAmt?.value ?? 0;
              feeCategory = feeItem?.category;
              feePercentage = feeItem?.percentage;
              txnFee = feeItem?.feeAmt?.value ?? 0;

              derivedVatRate =
                txnFee > 0 ? Number((txnVat / txnFee).toFixed(4)) : 0;
            }

            const txnAmt = Number(params.amount) + txnFee + txnVat;

            const calculation = Util.Functions.CalculateFees({
              category: feeCategory,
              percentage: feePercentage,
              txnAmt: txnAmt,
              vatAmt: txnVat,
              feeAmt: txnFee,
            });

            setLoading(false);

            commitPurpose(localPurpose);

            if (params.editMode && params.fromConfirm) {
              // Navigate back to confirm with updated params
              navigation.navigate(PRV_Routes.TRANSFERS.W2W_TRANSFER.CONFIRM, {
                ...params,
                purpose: localPurpose,
                purposeLabel: localPurpose ? getPurposeLabel(localPurpose) : '',
                purposeIcon: getPurposeIcon(localPurpose),
                note: localNote,
                transferFees: Number(calculation.fee || txnFee) || 0,
                vatRate: derivedVatRate,
                vatAmount: Number(txnVat || 0),
                totalAmount: Number(txnAmt || 0),
              });
            } else {
              navigation.navigate(PRV_Routes.TRANSFERS.W2W_TRANSFER.CONFIRM, {
                ...params,
                purpose: localPurpose,
                purposeLabel: localPurpose ? getPurposeLabel(localPurpose) : '',
                purposeIcon: getPurposeIcon(localPurpose),
                note: localNote,
                transferFees: Number(calculation.fee || txnFee) || 0,
                vatRate: derivedVatRate,
                vatAmount: Number(txnVat || 0),
                totalAmount: Number(txnAmt || 0),
              });
            }
          } catch (error: any) {
            setLoading(false);
            dispatch(
              SetToast(API.getErrorMessage(error?.errorCode, error), 'danger')
            );
          }
        },
        disabled: !localPurpose || loading,
        loading: loading,
      },
    }),
    [
      params,
      localPurpose,
      localNote,
      userWallets,
      loading,
      dispatch,
      navigation,
      t,
      getPurposeIcon,
      getPurposeLabel,
      commitPurpose,
    ]
  );

  return {
    amount: params.amount,
    purpose: localPurpose,
    note: localNote,
    setNote: setLocalNote,
    radioGroupProps,
    footerProps
  };
};

export default useController;
