import { useCallback, useMemo } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useDispatch } from 'react-redux';
import { SetToast } from 'urpay/redux/redux.actions';
import API from 'src/api';
import { Util } from 'urpay/utils';
import { PrivateRoutes } from '../../../../../routes/RoutesList';
import { useCreationContext } from '../context/creationContext';
import { buildExecuteRegistrationRequest } from '../util';
import { DRAHIM_USER_STATUS } from '../../../api/constants';

const useVerificationController = () => {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const { personalInformation, kycAnswers, userStatus, acceptedTermIds } = useCreationContext();

  const onCompleteOTP = useCallback(async () => {
    try {
      const response = await API.API_Calls.Drahim.executeRegistration(
        buildExecuteRegistrationRequest(personalInformation, kycAnswers, userStatus, acceptedTermIds)
      );

      if (response?.withError) {
        dispatch(SetToast(API.getErrorMessage(response?.errorCode), 'danger'));
        navigation.goBack();
        return;
      }

      if (response?.body?.drahimUserStatus === DRAHIM_USER_STATUS.BLOCKED) {
        navigation.navigate(PrivateRoutes.DRAHIM.REJECTED);
        return;
      }

      navigation.navigate(PrivateRoutes.DRAHIM.SUCCESS, { registrationResult: response?.body });
    } catch (error: any) {
      dispatch(SetToast(API.getErrorMessage(error?.errorCode, error), 'danger'));
      navigation.goBack();
    }
  }, [navigation, dispatch, personalInformation, kycAnswers, userStatus, acceptedTermIds]);

  const data = useMemo(() => ({ purpose: Util.Constants.OTP_GENERATION_PURPOSE.DRAHIM_ACCOUNT_CREATION }), []);

  return { data, onCompleteOTP };
};

export default useVerificationController;
