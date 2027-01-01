import {
  useNavigation,
  useRoute,
  useFocusEffect,
  RouteProp,
} from '@react-navigation/native';
import {useCallback, useState, useMemo, useRef} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {PrivateRoutes as PRV_Routes} from 'src/v2/routes/RoutesList';
import {SetToast, SetLoginProcessDataAction} from 'urpay/redux/redux.actions';
import {
  getUserAvailableBalance,
  getUserConsumerName,
  getUserWallets,
  getUserMobile,
} from 'urpay/redux/redux.selectors';
import API from 'src/api';
import {Util} from 'urpay/utils';
import languageUtil from 'urpay/utils/languageUtil';

type RouteParams = {
  id: string;
};

type RequestDetailsType = {
  amount: {
    value: number;
    currency: string;
  };
  requestDateAndTime: any;
  requesterWalletNumber: string;
  receiverNameAr: string;
  receiverNameEn: string;
  requesterNameAr: string;
  requesterNameEn: string;
  receiverMobileNumber: string;
  requesterMobileNumber: string;
  transactionPurpose: string;
  transactionDescription?: string;
  status: string;
};

const useController = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<RouteProp<{params: RouteParams}, 'params'>>();
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const availableBalance = useSelector(getUserAvailableBalance);
  const userWallets = useSelector(getUserWallets);
  const [requestData, setRequestData] = useState<RequestDetailsType | null>(
    null
  );
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const insufficientBalanceModalRef = useRef<any>(null);

  const requestId = route.params?.id;

  // Determine if this is a sent request
  const isSentRequest = useMemo(() => {
    if (!requestData || !userWallets?.[0]?.id) return false;
    return requestData.requesterWalletNumber === userWallets[0].id;
  }, [requestData, userWallets]);

  // Check if request is pending
  const isPending = useMemo(() => {
    return requestData?.status === 'Requested';
  }, [requestData]);

  // Fetch request details
  const fetchRequestDetails = useCallback(async () => {
    if (!requestId) return;

    try {
      setIsLoading(true);
      const response =
        await API.API_Calls.MoneyRequest.moneyRequestDetailsInquiry({
          moneyRequestId: requestId,
        });

      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        setIsLoading(false);
        return;
      }

      setRequestData(response.body);
      setIsLoading(false);
    } catch (e: any) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      setIsLoading(false);
    }
  }, [requestId, dispatch]);

  // Refetch whenever this screen regains focus (e.g. after a successful
  // pay/reject/cancel action) so the status updates and the action
  // buttons hide themselves once the request is no longer pending.
  useFocusEffect(
    useCallback(() => {
      fetchRequestDetails();
    }, [fetchRequestDetails])
  );

  // Contact data for CellView
  const contactData = useMemo(() => {
    if (!requestData) return null;

    const receiverName = languageUtil.translate({
      ar: requestData.receiverNameAr,
      en: requestData.receiverNameEn,
    });

    const senderName = languageUtil.translate({
      ar: requestData.requesterNameAr,
      en: requestData.requesterNameEn,
    });

    const contactName = isSentRequest ? receiverName : senderName;
    const contactMobile = isSentRequest
      ? requestData.receiverMobileNumber
      : requestData.requesterMobileNumber;

    const initials =
      contactName
        ?.split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2) || '?';

    const dateTimeFormat = requestData.requestDateAndTime?.format
      ? requestData.requestDateAndTime.format(`${Util.Constants.DATE_FORMAT}`)
      : new Date(requestData.requestDateAndTime).toLocaleDateString();

    return {
      name: contactName || '-',
      mobile: contactMobile || '-',
      initials,
      isURPay: true, // Assume URPay user for now
      amount: requestData.amount.value,
      currency: requestData.amount.currency,
      date: dateTimeFormat,
    };
  }, [requestData, isSentRequest]);

  const requestDetailsData = useMemo(() => {
    if (!requestData) return [];

    const dateTimeFormat = requestData.requestDateAndTime?.format
      ? requestData.requestDateAndTime.format(
          `${Util.Constants.DATE_FORMAT} ${Util.Constants.TIME_FORMAT}`
        )
      : new Date(requestData.requestDateAndTime).toLocaleString();

    return [
      {
        id: 'type',
        title: {key: 'neopMoneyReq.ReqDet.Label1'},
        subtitle: {key: 'requests.paymentRequest'},
      },
      {
        id: 'regNo',
        title: {key: 'neopMoneyReq.ReqDet.Label2'},
        subtitle: requestId || '-',
      },
      {
        id: 'date',
        title: {key: 'neopMoneyReq.ReqDet.Label3'},
        subtitle: dateTimeFormat,
      },
      {
        id: 'note',
        title: {key: 'neopMoneyReq.ReqDet.Label4'},
        subtitle: requestData.transactionDescription || '-----',
      },
    ];
  }, [requestData, requestId]);

  // Handle go back
  const handleGoBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handlePay = useCallback(() => {
    if (!requestData) return;

    // Check if user has sufficient balance (exact logic from old code)
    if (availableBalance < parseFloat(requestData.amount.value.toString())) {
      insufficientBalanceModalRef.current?.open('top');
      return;
    }

    navigation.navigate(PRV_Routes.MONEY_REQUEST.OTP, {
      type: 'approve',
      id: requestId,
      amount: requestData.amount.value,
      name: languageUtil.translate({
        ar: requestData.requesterNameAr,
        en: requestData.requesterNameEn,
      }),
      image: null,
      comment: '',
    });
  }, [requestData, requestId, availableBalance, navigation]);

  // Handle Reject action with comment
  const handleRejectAction = useCallback(
    async (rejectComment: string) => {
      if (!requestData) return;

      setIsSubmitting(true);
      try {
        const response = await API.API_Calls.MoneyRequest.moneyRequestUpdate({
          moneyRequestId: requestId,
          moneyRequestUpdateDetails: {
            action: API.CONSTANTS.REQUEST_MONEY_UPDATE_DETAILS_ACTIONS.REJECT,
            sourceWalletNumber: userWallets[0].id,
            receiverComments: rejectComment,
          },
        });

        if (response.withError === true) {
          dispatch(
            SetToast(API.getErrorMessage(response.errorCode), 'danger')
          );
        } else {
          dispatch(SetToast(t('requests.messages.2'), 'success'));
          navigation.goBack();
        }
      } catch (e: any) {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      } finally {
        setIsSubmitting(false);
      }
    },
    [requestData, requestId, userWallets, dispatch, navigation, t]
  );

  // Handle Cancel action with comment
  const handleCancelAction = useCallback(
    async (cancelComment: string) => {
      if (!requestData) return;

      setIsSubmitting(true);
      try {
        const response = await API.API_Calls.MoneyRequest.moneyRequestUpdate({
          moneyRequestId: requestId,
          moneyRequestUpdateDetails: {
            action: API.CONSTANTS.REQUEST_MONEY_UPDATE_DETAILS_ACTIONS.CANCEL,
            sourceWalletNumber: userWallets[0].id,
            receiverComments: cancelComment,
          },
        });

        if (response.withError === true) {
          dispatch(
            SetToast(API.getErrorMessage(response.errorCode), 'danger')
          );
        } else {
          dispatch(SetToast(t('requests.messages.3'), 'success'));
          navigation.goBack();
        }
      } catch (e: any) {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      } finally {
        setIsSubmitting(false);
      }
    },
    [requestData, requestId, userWallets, dispatch, navigation, t]
  );

  return {
    contactData,
    requestDetailsData,
    handleGoBack,
    isLoading,
    isSentRequest,
    isPending,
    handlePay,
    handleRejectAction,
    handleCancelAction,
    isSubmitting,
    insufficientBalanceModalRef,
  };
};

export default useController;
