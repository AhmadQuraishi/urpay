import {useCallback, useState} from 'react';
import {useDispatch} from 'react-redux';
import {useNavigation} from '@react-navigation/core';
import {useTranslation} from 'react-i18next';
import {SetAccountParentVerification, SetToast} from 'urpay/redux/redux.actions';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {useCheckFamily} from 'src/hooks/useCheckFamily';
import {
  getFamilyRequestsDetails,
  updateFamilyRequest,
  getErrorMessage,
} from '../api';
import {FamilyRequestDetail} from '../api/types';
import {isDelinkOrMobileChange} from '../utils/isDelinkOrMobileChange';
import {successMessage} from '../utils/successMessage';

type UseFamilyRequestDetailsProps = {
  id?: string;
  onRefreshRequest?: (
    status?: boolean,
    tabChanged?: boolean,
  ) => Promise<void> | void;
  selectedTabIndex?: number;
};

type UseFamilyRequestDetailsReturn = {
  handleAcceptRequest: () => Promise<void>;
  getFamilyRequestDetail: () => Promise<void>;
  isSubmitting: boolean;
  requestDetail: FamilyRequestDetail | null;
};

export const useFamilyRequestDetails = ({
  id,
  onRefreshRequest,
  selectedTabIndex,
}: UseFamilyRequestDetailsProps): UseFamilyRequestDetailsReturn => {
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const navigation = useNavigation<any>();
  const {checkFamily} = useCheckFamily();

  const [requestDetail, setRequestDetail] =
    useState<FamilyRequestDetail | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const getFamilyRequestDetail = useCallback(async () => {
    if (!id) return;
    setIsSubmitting(true);
    try {
      const response = await getFamilyRequestsDetails({
        familyRequestId: id,
        invalidateCache: true,
      });
      setIsSubmitting(false);
      if (response.withError === true) {
        dispatch(SetToast(getErrorMessage(response.errorCode), 'danger'));
        return;
      }
      setRequestDetail(response?.familyRequest);
      // Clear the state of Parent Verification
      dispatch(
        SetAccountParentVerification({
          activeStep: 0,
          numberOfSteps: 0,
          phoneNumber: '',
          name: '',
          parentNationalID: '',
        }),
      );
    } catch (e: any) {
      setIsSubmitting(false);
      dispatch(SetToast(getErrorMessage(e?.errorCode), 'danger'));
    }
  }, [dispatch, id]);

  const handleAcceptRequest = useCallback(async () => {
    if (isDelinkOrMobileChange(requestDetail?.type)) {
      setIsSubmitting(true);
      try {
        const response = await updateFamilyRequest({
          familyRequestId: requestDetail?.id as string,
          action: 'APPROVE',
        });
        setIsSubmitting(false);
        if (response.withError === true) {
          dispatch(SetToast(getErrorMessage(response.errorCode), 'danger'));
        } else {
          dispatch(SetToast(t(successMessage(requestDetail?.type)), 'success'));
          await checkFamily();
          await getFamilyRequestDetail();
        }
      } catch (e: any) {
        setIsSubmitting(false);
        dispatch(SetToast(getErrorMessage(e?.errorCode), 'danger'));
      }
    } else {
      navigation.navigate(PrivateRoutes.FAMILY_REQUESTS_V2.WALLET_LINKING, {
        item: requestDetail,
        onRefreshRequest,
        selectedTabIndex,
      });
    }
  }, [
    requestDetail,
    onRefreshRequest,
    selectedTabIndex,
    dispatch,
    t,
    checkFamily,
    getFamilyRequestDetail,
    navigation,
  ]);

  return {
    handleAcceptRequest,
    getFamilyRequestDetail,
    isSubmitting,
    requestDetail,
  };
};
