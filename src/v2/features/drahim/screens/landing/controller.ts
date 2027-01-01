import { useCallback } from 'react';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { useDispatch } from 'react-redux';
import { SetToast } from 'urpay/redux/redux.actions';
import API from 'src/api';
import { PrivateRoutes } from '../../../../routes/RoutesList';
import { useCreationContext } from '../kyc/context/creationContext';
import { DRAHIM_USER_STATUS } from '../../api/constants';

const GATE_TARGET_SCREEN: Partial<Record<string, string>> = {
  [DRAHIM_USER_STATUS.NOT_EXIST]: PrivateRoutes.DRAHIM.WELCOME,
  // [DRAHIM_USER_STATUS.EXPIRED]: PrivateRoutes.DRAHIM.PERSONAL_INFORMATION,
  [DRAHIM_USER_STATUS.ACTIVE]: PrivateRoutes.DRAHIM.MAIN_PROFILE,
};

const useLandingController = () => {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const { setUserStatus } = useCreationContext();

  useFocusEffect(
    useCallback(() => {
      (async () => {
        try {
          const response = await API.API_Calls.Drahim.getUserStatus();

          if (response.withError) {
            dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
            navigation.getParent()?.goBack();
            return;
          }

          const status = response.body;
          if (status?.partyAliasId) {
            API.setHeaderData({ xUserId: status.partyAliasId });
          }
          setUserStatus(status);

          const target = GATE_TARGET_SCREEN[status?.userStatus ?? ''] ?? PrivateRoutes.DRAHIM.WELCOME;
          navigation.replace(target);
        } catch (e: any) {
          dispatch(SetToast(API.getErrorMessage(e?.errorCode, e), 'danger'));
          navigation.getParent()?.goBack();
        }
      })();
    }, [dispatch, navigation, setUserStatus])
  );
};

export default useLandingController;
