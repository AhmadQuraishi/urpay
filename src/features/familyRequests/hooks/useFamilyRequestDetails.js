//@flow

import getTestId from 'urpay/utils/getTestId';
import type {GetFamilyRequestDetailsResType} from '../api/familyRequests.types';

import API from '../../../api';
import {SetToast} from '../../../redux/redux.actions/setToast';
import {PrivateRoutes} from '../../../routes/RoutesList';
import {
  isChangeMobileType,
  isDelinkOrMobileChange,
  isDelinkType,
} from '../utils/isDelinkOrMobileChange';
import {successMessage} from '../utils/successMessage';
import {useNavigation} from '@react-navigation/core';

import {useCallback, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';
import {SetAccountParentVerification} from 'urpay/redux/redux.actions';
import {useCheckFamily} from 'src/hooks/useCheckFamily';

type ReturnType = {
  handleAcceptRequest: () => Promise<void>,
  getFamilyRequestDetail: () => Promise<void>,
  isSubmitting: boolean,
  requestDetail: GetFamilyRequestDetailsResType | null,
};

type Props = {
  id?: string,
  onRefreshRequest?: () => Promise<void> | void,
  selectedTabIndex?: number,
};

export const useFamilyRequestDetails = ({
  id,
  onRefreshRequest,
  selectedTabIndex,
}: Props): ReturnType => {
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const navigation = useNavigation();
  const {checkFamily} = useCheckFamily();

  const [requestDetail, setRequestDetails] =
    useState<GetFamilyRequestDetailsResType | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const getFamilyRequestDetail = useCallback(async () => {
    setIsSubmitting(true);
    try {
      const response =
        await API.API_Calls.FamilyRequest.getFamilyRequestsDetails({
          familyRequestId: id,
          invalidateCache: true,
        });

      if (response.withError === true) {
        setIsSubmitting(false);
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      } else {
        setIsSubmitting(false);
        setRequestDetails(response?.familyRequest);
        dispatch(
          SetAccountParentVerification({
            activeStep: 0,
            numberOfSteps: 0,
            phoneNumber: '',
            name: '',
            parentNationalID: '',
          })
        ); // clear the state of  Parent Verification
      }
    } catch (e) {
      setIsSubmitting(false);
      return dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
    }
  }, [dispatch, t, id]);

  const handleAcceptRequest = useCallback(async () => {
    if (isDelinkOrMobileChange(requestDetail?.type)) {
      setIsSubmitting(true);
      try {
        const response = await API.API_Calls.FamilyRequest.updateFamilyRequest({
          familyRequestId: requestDetail?.id,
          action: 'APPROVE',
        });
        setIsSubmitting(false);
        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        } else {
          dispatch(SetToast(t(successMessage(requestDetail?.type)), 'success'));
          await checkFamily();
          await getFamilyRequestDetail();
        }
      } catch (e) {
        setIsSubmitting(false);
        return dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
      }
    } else {
      navigation.navigate(PrivateRoutes.FAMILY_REQUEST.FAMILY_WALLET_LINKING, {
        item: requestDetail,
        onRefreshRequest,
        selectedTabIndex,
      });
    }
  }, [requestDetail, onRefreshRequest, selectedTabIndex]);

  return {
    handleAcceptRequest,
    getFamilyRequestDetail,
    isSubmitting,
    requestDetail,
  };
};
