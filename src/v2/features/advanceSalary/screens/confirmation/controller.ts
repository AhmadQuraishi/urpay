import {useCallback, useEffect, useState, useRef} from 'react';
import API from 'src/api';
import {useNavigation, useRoute} from '@react-navigation/core';
import {useDispatch} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import type {BottomSheetRef} from 'src/v2/components/organisms/bottomSheet';
import type {ApplicationItem} from '../../api/types';
import AdvanceSalaryUtils from '../../utils/functions';

export const useController = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const dispatch = useDispatch();
  const cancelModalRef = useRef<BottomSheetRef>(null);

  const [offerDetails, setOfferDetails] = useState<ApplicationItem | undefined>(
    undefined
  );
  const [confirming, setConfirming] = useState<boolean>(false);

  const applicationId = route.params?.applicationId;

  const getOfferDetails = useCallback(async () => {
    try {
      const response =
        await API.API_Calls.AdvanceSalaryV2.AdvanceSalaryOfferDetails({
          applicationId,
        });
      if (response.withError) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }
      const app = Array.isArray(response?.body?.application)
        ? response.body.application[0]
        : response?.body?.application;
      setOfferDetails(app);
    } catch (e: any) {
      dispatch(SetToast(API.getErrorMessage(e?.errorCode), 'danger'));
      AdvanceSalaryUtils.resetToRequests(navigation);
    }
  }, [applicationId, dispatch, navigation]);

  const onIVRCall = useCallback(() => {
    navigation.navigate(PrivateRoutes.ADVANCE_SALARY.IVR, {applicationId});
  }, [navigation, applicationId]);

  const onConsent = useCallback(
    async (consent: 'ACCEPT' | 'DECLINE') => {
      try {
        cancelModalRef.current?.close?.();

        if (
          offerDetails?.applicationStatus === 'IVR_WAITING' &&
          consent === 'ACCEPT'
        ) {
          onIVRCall();
          return;
        }

        setConfirming(true);
        const response =
          await API.API_Calls.AdvanceSalaryV2.AcceptDeclineContract({
            applicationId,
            consent,
          });
        if (response?.withError) {
          throw response;
        }

        if (consent === 'ACCEPT') {
          onIVRCall();
        } else {
          AdvanceSalaryUtils.resetToRequests(navigation);
        }
      } catch (e: any) {
        dispatch(
          SetToast(API.getErrorMessage(e?.errorCode || e?.errorCode), 'danger')
        );
        AdvanceSalaryUtils.resetToRequests(navigation);
      } finally {
        setConfirming(false);
      }
    },
    [
      offerDetails?.applicationStatus,
      onIVRCall,
      navigation,
      applicationId,
      dispatch,
    ]
  );

  useEffect(() => {
    getOfferDetails();
  }, [getOfferDetails]);

  return {
    offerDetails,
    confirming,
    cancelModalRef,
    onConsent,
  };
};

export default useController;
