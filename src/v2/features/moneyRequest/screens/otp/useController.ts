import {RouteProp, useNavigation, useRoute} from '@react-navigation/native';
import {useCallback, useRef} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import {getUserWallets} from 'urpay/redux/redux.selectors';
import API from 'src/api';
import {Util} from 'urpay/utils';
import {useTranslation} from 'react-i18next';
import {InfoModelRef} from 'src/v2/components/templates/sheets/infoModal';

const IVR_REQUIRED_ERROR_CODE = 'E430191';

type RouteParams = {
  type?: 'approve' | 'reject' | 'cancel';
  id?: string;
  amount?: number;
  name?: string;
  image?: string | null;
  comment?: string; // Comment from previous screen (if any)
};

const useController = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<RouteProp<{params: RouteParams}, 'params'>>();
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const userWallets = useSelector(getUserWallets);
  
  const isApprovalFlow = route.params?.type === 'approve';
  const requestId = route.params?.id;
  const comment = route.params?.comment || '';

  const purpose = Util.Constants.OTP_GENERATION_PURPOSE.MONEY_REQUEST_ACCEPTANCE;
  const params = {
    sourceWalletNumber: userWallets[0]?.id,
    moneyRequestId: requestId,
  };
  const ivrModalRef = useRef<InfoModelRef>(null);

  const onCompleteOTP = useCallback(
    async () => {
      try {
        // OTP is ONLY used for approval flow (Pay action)
        if (!isApprovalFlow || !requestId) {
          return;
        }

        // Call moneyRequestUpdate after OTP validation (matching old implementation)
        const response = await API.API_Calls.MoneyRequest.moneyRequestUpdate({
          moneyRequestId: requestId,
          moneyRequestUpdateDetails: {
            action: API.CONSTANTS.REQUEST_MONEY_UPDATE_DETAILS_ACTIONS.APPROVE,
            sourceWalletNumber: userWallets[0].id,
            receiverComments: comment, // Use comment from route params
          },
        });

        if (response.withError === true) {
          if (response.errorCode === IVR_REQUIRED_ERROR_CODE) {
            ivrModalRef.current?.open();
          } else {
            dispatch(
              SetToast(API.getErrorMessage(response.errorCode), 'danger')
            );
          }
          return;
        }

        // Success - matching old implementation
        dispatch(SetToast(t('requests.messages.1'), 'success'));
        
        // Navigate back and trigger refresh
        navigation.goBack();
      } catch (e: any) {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      }
    },
    [
      isApprovalFlow,
      requestId,
      userWallets,
      comment,
      dispatch,
      navigation,
      t,
    ]
  );

  const formattedAmount = Util.Functions.MoneyFormat(route.params?.amount ?? 0);

  // Handle closing the IVR fallback confirmation (matching old code's
  // SendMoneyToURPayIVRModal close behavior: close + go back)
  const handleIVRDone = useCallback(() => {
    ivrModalRef.current?.close();
    navigation.goBack();
  }, [navigation]);

  return {
    onCompleteOTP,
    purpose,
    params,
    ivrModalRef,
    handleIVRDone,
    formattedAmount,
  };
};

export default useController;
