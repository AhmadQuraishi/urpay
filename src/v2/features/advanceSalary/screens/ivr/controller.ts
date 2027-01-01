import {useCallback, useRef} from 'react';
import {useNavigation, useRoute} from '@react-navigation/core';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import API from 'urpay/api';
import useTimedApiCaller from 'src/container/qatta/hooks/useTimedApiCaller';
import AdvanceSalaryUtils from '../../utils/functions';

export const useController = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();

  const pollingClearRef = useRef<(() => void) | undefined>();

  const IVRTimeOut = useCallback(async () => {
    try {
      pollingClearRef.current?.();
      const response =
        await API.API_Calls.AdvanceSalaryV2.AdvanceSalaryRejectIVR({
          applicationId: route.params?.applicationId,
          input: {input: {action: 'REJECT'}},
        });
      if (response?.withError) {
        throw response;
      }

      AdvanceSalaryUtils.resetToRequests(navigation);
    } catch (error) {
      // fallback navigation on error
      AdvanceSalaryUtils.resetToRequests(navigation);
    }
  }, [route.params?.applicationId, navigation]);

  const checkIVRStatus = useCallback(
    async (clearTimes?: () => void) => {
      pollingClearRef.current = clearTimes;
      try {
        const response =
          await API.API_Calls.AdvanceSalaryV2.AdvanceSalaryIVRStatus({
            applicationId: route.params?.applicationId,
          });

        switch (response.body?.stageStatus) {
          case 'REJECT':
            clearTimes?.();
            navigation.goBack();
            break;
          case 'PENDING_CONTRACT_SIGN':
            clearTimes?.();
            navigation.navigate(PrivateRoutes.ADVANCE_SALARY.CONTRACTS, {
              applicationId: route.params?.applicationId,
            });
            break;
          default:
            break;
        }
      } catch (e) {
        // ignore polling errors
      }
    },
    [route.params?.applicationId, navigation]
  );

  useTimedApiCaller(checkIVRStatus);

  const popScreen = useCallback(() => {
    navigation.navigate(PrivateRoutes.DASHBOARD.DASHBOARD);
  }, [navigation]);

  return {
    onFinish: IVRTimeOut,
    popScreen,
  };
};

export default useController;
