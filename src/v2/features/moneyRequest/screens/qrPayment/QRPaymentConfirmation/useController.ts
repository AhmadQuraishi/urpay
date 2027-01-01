import {
  RouteProp,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
import moment from 'moment';
import {SetToast} from 'urpay/redux/redux.actions';
import {
  getContactsList,
  getUserAvailableBalance,
  getUserWallets,
} from 'urpay/redux/redux.selectors';
import API from 'src/api';
import {Util} from 'urpay/utils';
import {
  QRPaymentData,
  QR_PAYMENT_ERROR_CODES,
  QR_PAYMENT_ROUTES,
} from '../constants';

type RouteParams = {
  qrData?: {
    requestId?: string;
    walletNumber?: string;
  };
};

type QRRequestDetails = {
  amount: number;
  requesterName: string;
  requesterWalletNumber: string;
  mobile: string;
  expiryDate?: string;
  requestDate?: string;
};

type RequesterContact = {
  name?: string;
  userImg?: string;
  isURPay?: boolean;
};

const useController = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<RouteProp<{params: RouteParams}, 'params'>>();
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const availableBalance = useSelector(getUserAvailableBalance);
  const userWallets = useSelector(getUserWallets);
  const reduxContactList = useSelector(getContactsList);
  const insufficientBalanceModalRef = useRef<any>(null);
  const [requestData, setRequestData] = useState<QRRequestDetails | null>(
    null
  );
  const [requesterContact, setRequesterContact] =
    useState<RequesterContact | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const qrRequestId = route.params?.qrData?.requestId;

  const fetchRequesterContact = useCallback(
    async (mobile: string, requesterName: string) => {
      const savedContact = (reduxContactList as any[])?.find(
        (el) => el?.mobile === mobile
      );
      setRequesterContact({
        name: savedContact?.fullName || requesterName,
        userImg: savedContact?.img,
      });

      if (!mobile || mobile.length < 8) {
        dispatch(SetToast(t('general.messages.14'), 'danger'));
        return;
      }
      try {
        const response =
          await API.API_Calls.ConsumerMng.getConsumerProfileDisplayDetails({
            mobile,
          });
        if (response.withError) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          return;
        }
        setRequesterContact({
          name: savedContact?.fullName || requesterName,
          userImg: savedContact?.img || response.body?.img,
          isURPay: true,
        });
      } catch (e: any) {
        dispatch(SetToast(API.getErrorMessage(e?.errorCode, e), 'danger'));
      }
    },
    [reduxContactList, dispatch, t]
  );

  const fetchRequestDetails = useCallback(async () => {
    if (!qrRequestId) {
      setIsLoading(false);
      return;
    }
    try {
      setIsLoading(true);
      const response =
        await API.API_Calls.MoneyRequest.getMoneyRequestDetailsFromQR({
          qrMoneyRequestId: qrRequestId,
        });

      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }

      const body = response?.body;
      if (!body) return;

      await fetchRequesterContact(body.mobile, body.requesterName);
      (API as any).setHeaderData({
        xVerificationToken: body.xVerificationToken,
      });
      setRequestData({
        amount: Number(body.amount ?? 0),
        requesterName: body.requesterName,
        requesterWalletNumber: body.requesterWalletNumber,
        mobile: body.mobile,
        expiryDate: body.expiryDate,
        requestDate: body.requestDate,
      });
    } catch (e: any) {
      if (e?.errorCode === QR_PAYMENT_ERROR_CODES.QR_EXPIRED) {
        dispatch(SetToast(t('MoneyReq.ExpiredQR.ErrorMsg'), 'danger'));
      } else {
        dispatch(SetToast(API.getErrorMessage(e?.errorCode, e), 'danger'));
      }
      navigation.goBack();
    } finally {
      setIsLoading(false);
    }
  }, [qrRequestId, fetchRequesterContact, dispatch, navigation, t]);

  useEffect(() => {
    fetchRequestDetails();
  }, [fetchRequestDetails]);

  const contactName = requesterContact?.name || requestData?.requesterName;

  const contactAvatar = useMemo(() => {
    const image = requesterContact?.userImg;
    return {
      text: image ? undefined : contactName || 'name',
      imageName: image ? Util.Functions.GetProfileImageURI(image) : undefined,
      badgeIconName:
        requesterContact?.isURPay && contactName ? 'UrpayBadge' : undefined,
      backgroundColor: Util.Functions.GetNameBgColor('name'),
      size: 'small' as const,
    };
  }, [requesterContact?.userImg, requesterContact?.isURPay, contactName]);

  const requestDetailsData = useMemo(() => {
    if (!requestData) return [];

    return [
      {
        id: 'type',
        title: {key: 'MoneyReq.Reciever.Label1'},
        subtitle: {key: 'MoneyReq.Reciever.Option1'},
      },
      {
        id: 'date',
        title: {key: 'MoneyReq.Reciever.Label4'},
        subtitle:
          moment(new Date(requestData.requestDate as string)).format(
            'DD/MM/YYYY hh:mm A'
          ) || '--',
      },
      {
        id: 'mobile',
        title: {key: 'MoneyReq.Reciever.Label5'},
        subtitle: requestData.mobile || '--',
      },
    ];
  }, [requestData]);

  const handlePay = useCallback(async () => {
    if (!requestData) return;

    if (availableBalance < requestData.amount) {
      insufficientBalanceModalRef.current?.open('top');
      return;
    }

    setIsSubmitting(true);
    try {
      const response =
        await API.API_Calls.MoneyRequest.validateAccountForMoneyRequestThroughQR(
          {
            walletNumber: userWallets?.[0]?.id,
          }
        );

      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }

      if (!response?.body) return;

      const paymentData: QRPaymentData = {
        amount: requestData.amount,
        requesterName: contactName || requestData.requesterName,
        requesterWalletNumber: requestData.requesterWalletNumber,
        requesterMobileNumber: requestData.mobile,
        expiryDate: requestData.expiryDate,
        xVerificationToken: response.body.xVerificationToken,
      };

      navigation.navigate(QR_PAYMENT_ROUTES.OTP, {paymentData});
    } catch (e: any) {
      dispatch(SetToast(API.getErrorMessage(e?.errorCode, e), 'danger'));
    } finally {
      setIsSubmitting(false);
    }
  }, [
    requestData,
    contactName,
    availableBalance,
    userWallets,
    dispatch,
    navigation,
  ]);

  return {
    contactName,
    contactAvatar,
    requestDetailsData,
    amount: requestData?.amount ?? 0,
    hasData: Boolean(requestData),
    isLoading,
    isSubmitting,
    handlePay,
    insufficientBalanceModalRef,
  };
};

export default useController;
