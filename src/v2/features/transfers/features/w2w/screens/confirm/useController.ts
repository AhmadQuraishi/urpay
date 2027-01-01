import * as React from 'react';
import {useNavigation, useRoute, RouteProp} from '@react-navigation/core';
import {useDispatch, useSelector} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import API from 'src/api';
import {Util} from 'urpay/utils';
import {
  getUserWallets,
  getUserMobile,
  getOptimizedContacts,
} from 'urpay/redux/redux.selectors';
import i18n from 'i18next';

export type ConfirmSharedParams = {
  amount: number;
  purpose: string;
  purposeLabel?: string;
  purposeIcon?: string;
  note: string;
  mobile: string;
  formattedMobile: string;
  beneficiaryName?: string;
  contact?: any;
  transferFees: number;
  vatRate: number;
  vatAmount: number;
  totalAmount: number;
};

export const useController = () => {
  const navigation = useNavigation();
  const route =
    useRoute<RouteProp<Record<string, ConfirmSharedParams>, string>>();
  const dispatch = useDispatch();
  const userWallets = useSelector(getUserWallets);
  const userMobile = useSelector(getUserMobile);
  const optimizedContacts = useSelector(getOptimizedContacts);
  const [loading, setLoading] = React.useState(false);
  const [notAllowed, setNotAllowed] = React.useState(false);
  const [beneficiaryName, setBeneficiaryName] = React.useState<
    string | undefined
  >();
  const [beneficiaryImage, setBeneficiaryImage] = React.useState<
    string | undefined
  >();

  const params = React.useMemo(
    () => (route.params || {}) as ConfirmSharedParams,
    [route.params]
  );

  // Get the display purpose (label if available, otherwise fallback to value)
  const displayPurpose = React.useMemo(() => {
    if (params.purposeLabel) {
      // This would be a translation key like 'neopRemit.PorpTran.Option1'
      return params.purposeLabel;
    }
    // Fallback to the value if no label available
    return params.purpose || '-';
  }, [params.purpose, params.purposeLabel]);

  React.useEffect(() => {
    setBeneficiaryName(params.beneficiaryName);
  }, [params.beneficiaryName]);

  React.useEffect(() => {
    if (params.contact && !(params.contact.isURPay || params.contact.isUrpay)) {
      setBeneficiaryName(undefined);
    }
  }, [params.contact]);

  React.useEffect(() => {
    if (params.contact?.isURPay || params.contact?.isUrpay) {
      const fetchProfile = async () => {
        try {
          const response = await API.API_Calls.ConsumerMng.getConsumerProfileDisplayDetails({
            mobile: params.mobile,
          });

          if (response?.withError) {
            if (Util.Functions.isRateLimitExceeded(response.errorCode)) {
              setNotAllowed(true);
            }
            dispatch(
              SetToast(
                API.getErrorMessage(response.errorCode, response),
                'danger'
              )
            );
          } else {
            let nameInternal =
              optimizedContacts !== undefined && params.mobile
                ? optimizedContacts[params.mobile]
                : undefined;

            if (nameInternal === undefined) {
              nameInternal =
                i18n.language === 'en'
                  ? response.body?.name?.en ||
                    response.body?.consumer?.displayNameEn
                  : response.body?.name?.ar ||
                    response.body?.consumer?.displayNameAr;
            }

            if (nameInternal) {
              setBeneficiaryName(nameInternal);
            }

            if (
              (response.body?.img || response.body?.consumer?.img) &&
              params.contact?.fullName
            ) {
              setBeneficiaryImage(
                response.body?.img || response.body?.consumer?.img
              );
            }
          }
        } catch (e: any) {
          if (Util.Functions.isRateLimitExceeded(e?.errorCode)) {
            setNotAllowed(true);
          }
          dispatch(SetToast(API.getErrorMessage(e?.errorCode, e), 'danger'));
        }
      };

      setTimeout(() => fetchProfile(), 0);
    }
  }, [params.contact, params.mobile, optimizedContacts, dispatch]);

  const fees = params.transferFees ?? 0;
  const vat = Number(params.vatAmount ?? 0);
  const total = Number(params.totalAmount ?? params.amount + fees + vat);

  const handleEditAmount = React.useCallback(() => {
    (navigation as any).navigate(PrivateRoutes.TRANSFERS.W2W_TRANSFER.AMOUNT, {
      ...params,
      editMode: true,
      fromConfirm: true,
    });
  }, [navigation, params]);

  const handleEditPurpose = React.useCallback(() => {
    (navigation as any).navigate(PrivateRoutes.TRANSFERS.W2W_TRANSFER.PURPOSE, {
      ...params,
      editMode: true,
      fromConfirm: true,
    });
  }, [navigation, params]);

  const handleEditNote = React.useCallback(() => {
    (navigation as any).navigate(PrivateRoutes.TRANSFERS.W2W_TRANSFER.PURPOSE, {
      ...params,
      editMode: true,
      fromConfirm: true,
    });
  }, [navigation, params]);

  const handleEditMobile = React.useCallback(() => {
    (navigation as any).navigate(
      PrivateRoutes.TRANSFERS.W2W_TRANSFER.ONE_TIME_TRANSFER,
      {
        ...params,
        editMode: true,
        fromConfirm: true,
      }
    );
  }, [navigation, params]);

  const handleConfirm = React.useCallback(async () => {
    setLoading(true);
    try {
      const isURPay = params.contact?.isURPay || params.contact?.isUrpay;

      // const otpPurpose = isURPay
      //   ? Util.Constants.OTP_GENERATION_PURPOSE.WALLET_TO_WALLET
      //   : Util.Constants.OTP_GENERATION_PURPOSE.MONEY_GIFT;

      // const responseOTP = await API.API_Calls.Authentication.generateOTP({
      //   mobileNumber: userMobile,
      //   purpose: otpPurpose,
      //   params: {
      //     sourceWalletNumber: userWallets?.[0]?.id,
      //     targetMobileNumber: params.mobile,
      //     Amount: params.amount?.toString(),
      //   },
      // });

      // if (responseOTP.withError === true) {
      //   dispatch(
      //     SetToast(
      //       (API as any).getErrorMessage(responseOTP.errorCode),
      //       'danger'
      //     )
      //   );
      //   setLoading(false);
      //   return;
      // }

      // API.setHeaderData({otpToken: responseOTP.body.OTPToken});

      (navigation as any).navigate(PrivateRoutes.TRANSFERS.W2W_TRANSFER.OTP, {
        ...params,
        beneficiaryName: beneficiaryName || params.beneficiaryName,
        // otpRef: responseOTP.body.OTPReference,
      });
    } catch (error: any) {
      dispatch(SetToast(error?.message || 'Something went wrong', 'danger'));
    }finally {
      setLoading(false);
    }
  }, [dispatch, navigation, params, userMobile, userWallets]);

  const prefixCode = React.useMemo(() => {
    const name = beneficiaryName || params.beneficiaryName;
    if (!name) {
      return '?';
    }
    const parts = name.trim().split(/\s+/);
    const first = parts[0]?.[0] || '';
    const last = parts.length > 1 ? parts[parts.length - 1][0] || '' : '';
    return `${first}${last}`.toUpperCase();
  }, [beneficiaryName, params.beneficiaryName]);

  return {
    amount: params.amount,
    purpose: displayPurpose,
    purposeIcon: params.purposeIcon,
    note: params.note,
    beneficiaryName: beneficiaryName || params.beneficiaryName,
    mobile: params.mobile,
    formattedMobile: params.formattedMobile,
    fees,
    vatRate: params.vatRate,
    vat,
    total,
    contact: params.contact,
    beneficiaryImage,
    handleConfirm,
    handleEditAmount,
    handleEditPurpose,
    handleEditNote,
    handleEditMobile,
    loading,
    disabled: loading || notAllowed,
    prefixCode,
  };
};

export default useController;
