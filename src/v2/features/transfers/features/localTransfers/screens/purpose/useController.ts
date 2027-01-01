import * as React from 'react';
import {useNavigation, useRoute, RouteProp} from '@react-navigation/core';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {RadioGroupProps} from 'src/v2/components/organisms/radioGroup';
import API from 'src/api';
import {Util} from 'urpay/utils';
import {useDispatch, useSelector} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import {getUserWallets} from 'urpay/redux/redux.selectors';
import {PrivateRoutes as PRV_Routes} from 'src/v2/routes/RoutesList';
import {IScreenFooterProps} from 'src/v2/components/molecules/screenFooter';
import {
  TRANSFER_TYPES,
  useGetLastPurposeOfTransfer,
} from 'src/v2/features/transfers/hooks/useGetLastPurposeOfTransfer';
import {useTranslation} from 'react-i18next';

export type PurposeSharedParams = {
  amount: number;
  bankName?: string;
  iban?: string;
  beneficiaryName?: string;
  beneficiaryAccount?: string;
  transferFees?: number;
  vatRate?: number;
  beneficiaryId?: string;
  purposeIcon?: string;
};

export const useController = () => {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const route =
    useRoute<RouteProp<Record<string, PurposeSharedParams>, string>>();
  const userWallets = useSelector(getUserWallets);

  const params = React.useMemo(
    () => (route.params || ({} as any)) as PurposeSharedParams,
    [route.params]
  );

  const amount = (params as any)?.amount;
  const [purpose, setPurpose] = React.useState<string | undefined>(
    (params as any)?.purpose
  );
  const [note, setNote] = React.useState<string>((params as any)?.note || '');
  const [feesPayer, setFeesPayer] = React.useState<boolean>(
    (params as any)?.feesPayer || false
  );
  const [loading, setLoading] = React.useState<boolean>(false);
  const {t} = useTranslation();
  const [noteError, setNoteError] = React.useState<string>();
  const noteRegex = React.useMemo(
    () =>
      new RegExp(Util.RemoteConfig.getRegexConfig()?.localTransfer?.note),
    []
  );

  const onChangeNote = React.useCallback((text: string) => {
    setNote(text);
    setNoteError(undefined);
  }, []);

  // Checks the note (on blur and on Next); an empty note is valid
  const validateNote = React.useCallback(() => {
    const isValid = !note || noteRegex.test(note);
    setNoteError(isValid ? undefined : t('neopLocal.Purpose.Validation'));
    return isValid;
  }, [note, noteRegex, t]);

  const beneficiaryId = (params as any)?.beneficiaryId;

  const commitPurpose = useGetLastPurposeOfTransfer({
    transferType: TRANSFER_TYPES.LOCAL,
    beneficiaryId,
    purpose,
    onPrefill: setPurpose,
  });

  const radioOptions = React.useMemo(
    () => [
      { label: { key: 'neopLocal.Purpose.Option3' }, value: '001', iconName: 'person-expenses'},
      { label: { key: 'neopLocal.Purpose.Option4' }, value: '002', iconName: 'RevampMedical'},
      { label: { key: 'neopLocal.Purpose.Option1' }, value: '004', iconName: 'RevampLabor'},
      { label: { key: 'neopLocal.Purpose.Option2' }, value: '005', iconName: 'RevampPlane'},
    ],
    []
  );

  const getPurposeIcon = React.useCallback((val: string | undefined) => {
    return radioOptions.find(opt => opt.value === val)?.iconName;
  }, [radioOptions]);

  const radioGroupProps: RadioGroupProps = React.useMemo(
    () => ({
      value: purpose ?? undefined,
      onValueChange: (val: string) => setPurpose(val),
      options: radioOptions,
      size: 'large',
      showSelectionBackground: true,
      withRadius: true,
      radioPosition: 'end',
      skeleton: false,
    }),
    [purpose, radioOptions]
  );

  const handleFeesChange = React.useCallback((values: Record<string, any>) => {
    setFeesPayer(Boolean(values?.fees));
  }, []);

  const footerProps: IScreenFooterProps = React.useMemo(
    () => ({
      primaryButton: {
        label: {key:'Next.Button'},
        onPress: async () => {
          try {
            if (!validateNote()) {
              return;
            }

            setLoading(true);
            commitPurpose(purpose);
            const sourceWalletNumber = userWallets?.[0]?.id;

            const validateReq = {
              amount: Number(amount),
              currency: 'SAR',
              sourceWalletNumber,
              transactionRequestType:
                Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_SARIE,
              sendAmountIncludingFees: feesPayer,
              beneficiaryId,
              notes: note,
            };

            const response = await (
              API as any
            ).API_Calls.Transfers.walletToBankValidation(validateReq as any);

            setLoading(false);

            if (response?.withError) {
              dispatch(
                SetToast(API.getErrorMessage(response.errorCode), 'danger')
              );
              return;
            }

            const feeItem = response?.body?.[0];
            const txnAmt = feeItem?.totalAmountToCollect;
            const txnVat = feeItem?.vatAmt?.value ?? 0;
            const feeCategory = feeItem?.category;
            const feePercentage = feeItem?.percentage;
            const txnFee = feeItem?.feeAmt?.value ?? 0;

            const calculation = Util.Functions.CalculateFees({
              category: feeCategory,
              percentage: feePercentage,
              txnAmt: txnAmt,
              vatAmt: txnVat,
              feeAmt: txnFee,
            });
            const derivedVatRate =
              txnFee > 0 ? Number((txnVat / txnFee).toFixed(4)) : 0;

            // @ts-ignore
            navigation.navigate(PRV_Routes.TRANSFERS.LOCAL_TRANSFER.CONFIRM, {
              ...params,
              amount,
              purpose,
              purposeIcon: getPurposeIcon(purpose),
              note,
              feesPayer,
              transferFees: Number(calculation.fee || txnFee) || 0,
              vatRate: derivedVatRate,
              vatAmount: Number(txnVat || 0),
              totalAmount: Number(txnAmt || 0),
              isIPS: feeItem?.isIPS ?? false,
            });
          } catch (error: any) {
            setLoading(false);
            dispatch(
              SetToast(API.getErrorMessage(error?.errorCode, error), 'danger')
            );
          }
        },

        disabled: !purpose || loading,
        loading: loading,
      },
    }),
    [
      navigation,
      params,
      amount,
      purpose,
      note,
      feesPayer,
      userWallets,
      loading,
      dispatch,
      navigation,
      commitPurpose,
      validateNote,
    ]
  );


    const handleCancelTransfer = React.useCallback(() => {
      navigation.popToTop?.();
    }, [navigation]);

  return {
    amount,
    purpose,
    note,
    setNote,
    onChangeNote,
    validateNote,
    noteError,
    feesPayer,
    setFeesPayer,
    handleFeesChange,
    radioGroupProps,
    footerProps,
    handleCancelTransfer
  };
};

export default useController;
