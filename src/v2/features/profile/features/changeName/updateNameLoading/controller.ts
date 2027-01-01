import {useCallback, useEffect, useRef} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/core';
import API from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions/setToast';
import {getUserConsumerId} from 'urpay/redux/redux.selectors';
import {Util} from 'urpay/utils/index';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

const useController = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation<any>();
  const consumerId = useSelector(getUserConsumerId);
  const hasRunRef = useRef(false);

  const handleUpdate = useCallback(async () => {
    if (!consumerId) {
      dispatch(SetToast(API.getErrorMessage(undefined), 'danger'));
      navigation.goBack();
      return;
    }

    try {
      const response = await API.API_Calls.ConsumerMng.updateYakeenUserInformation({
        consumerId: String(consumerId),
        updateType: 'NAME',
      });

      if (response.withError) {
        throw response;
      }

      await Util.SharedProcess.GetConsumerDetails(consumerId, true, true);

      navigation.replace(PrivateRoutes.DASHBOARD.UPDATE_NAME_SUCCESS);
    } catch (e: any) {
      dispatch(SetToast(API.getErrorMessage(e?.errorCode, e), 'danger'));
      navigation.goBack();
    } finally {
      // no-op
    }
  }, [consumerId, dispatch, navigation]);

  useEffect(() => {
    if (hasRunRef.current) {
      return;
    }
    hasRunRef.current = true;
    handleUpdate();
  }, [handleUpdate]);

  return {};
};

export default useController;
