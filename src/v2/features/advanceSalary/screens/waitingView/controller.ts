import { useCallback, useEffect } from 'react';
import API from 'src/api';
import { useNavigation } from '@react-navigation/core';
import { useDispatch } from 'react-redux';
import { SetToast } from 'urpay/redux/redux.actions';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import AdvanceSalaryUtils from '../../utils/functions';

type UseControllerReturn = {};

export const useController = (): UseControllerReturn => {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();

  const startProcess = useCallback(async () => {
    try {
      const response =
        await API.API_Calls.AdvanceSalaryV2.AdvanceSalaryStartProcess({
          action: 'START',
        });

      if (response?.withError) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        AdvanceSalaryUtils.resetToRequests(navigation);
      } else if (response?.body?.applicationStatus === 'PENDING_DECISION') {
        AdvanceSalaryUtils.resetToRequests(navigation);
      } else {
        navigation.navigate(PrivateRoutes.ADVANCE_SALARY.CONFIRMATION, {
          applicationId: response?.body?.applicationId,
        });
      }
    } catch (e: any) {
      dispatch(SetToast(API.getErrorMessage(e?.errorCode), 'danger'));
      AdvanceSalaryUtils.resetToRequests(navigation);
    }
  }, [dispatch, navigation]);

  useEffect(() => {
    startProcess();
  }, []);

  return {};
};

export default useController;
