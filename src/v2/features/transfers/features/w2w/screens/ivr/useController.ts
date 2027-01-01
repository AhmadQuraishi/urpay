import {
  useNavigation,
  useRoute,
  RouteProp,
  StackActions,
} from '@react-navigation/core';
import {useDispatch} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {useCallback} from 'react';
import API from 'src/api';

export type IVRSharedParams = {
  amount?: number;
  purpose?: string;
  note?: string;
  mobile?: string;
  formattedMobile?: string;
  beneficiaryName?: string;
  transferFees?: number;
  vatRate?: number;
  vatAmount?: number;
  totalAmount?: number;
  contact?: any;
  requestId?: string;
  otpRef?: string;
};

export const useController = () => {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const route = useRoute<RouteProp<Record<string, IVRSharedParams>, string>>();

  const params = route.params || ({} as IVRSharedParams);
  const {
    amount,
    purpose,
    note,
    mobile,
    formattedMobile,
    beneficiaryName,
    contact,
  } = params;

  const onSuccess = useCallback(async () => {
    // Get transaction ID from IVR response
    // ScreenWithIVR doesn't pass the response, so we'll use requestId
    // If needed, we can fetch the latest IVR status to get transactionReferenceId
    let txnId = params.requestId;

    try {
      // Try to get the transaction ID from IVR status
      if (params.requestId) {
        const response = await API.API_Calls.Transfers.getIVRCallStatus({
          requestId: params.requestId,
        });
        txnId = response?.transactionReferenceId || params.requestId;
      }
    } catch (e) {
      // Fallback to requestId
      txnId = params.requestId;
    }

    // Navigate to success screen with transaction ID
    // @ts-ignore
    navigation.navigate(PrivateRoutes.TRANSFERS.W2W_TRANSFER.SUCCESS, {
      amount,
      purpose,
      note,
      mobile,
      formattedMobile,
      beneficiaryName,
      contact,
      txnId,
      referenceNumber: txnId,
    });
  }, [navigation, params]);

  const onFailed = useCallback(() => {
    dispatch(SetToast('Transfer cancelled or verification failed', 'danger'));
    const parent = navigation.getParent();
    if (parent) {
      parent.goBack();
    } else {
      navigation.dispatch(StackActions.popToTop());
    }
  }, [navigation]);

  const popScreen = useCallback(() => {
    const parent = navigation.getParent();
    if (parent) {
      parent.goBack();
    } else {
      navigation.dispatch(StackActions.popToTop());
    }
  }, [navigation]);

  const requiresCallConfirmation = params.amount ? params.amount > 500 : false;

  return {
    requestId: params.requestId,
    amount,
    formattedMobile,
    requiresCallConfirmation,
    onSuccess,
    onFailed,
    popScreen,
  };
};

export default useController;
