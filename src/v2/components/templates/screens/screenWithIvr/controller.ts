import {StackActions, useNavigation} from '@react-navigation/core';
import API from 'src/api';
import {getUserMobile} from 'urpay/redux/redux.selectors';
import {useDispatch, useSelector} from 'react-redux';
import {Util} from 'urpay/utils/index';
import useTimedApiCaller from 'src/container/qatta/hooks/useTimedApiCaller';
import {SetIsTabsShowing} from 'urpay/redux/redux.actions';
import {useCallback, useEffect} from 'react';

const useScreenWithIvrController = ({
  onSuccess,
  bulkId,
  requestId,
  onFailed,
  onExpired,
}) => {
  const IVR_CALL_STATUSES = Util.Constants.IVR_CALL_STATUSES;
  const navigation = useNavigation();
  const userMobile = useSelector(getUserMobile);
  const dispatch = useDispatch();
  const checkIVRStatus = useCallback(
    async (clearTimes) => {
      try {
        if (!requestId) {
          return;
        }
        const response = await API.API_Calls.Transfers.getIVRCallStatus({
          bulkId,
          requestId,
        });
        switch (response?.statusCode) {
          case IVR_CALL_STATUSES.PENDING_IVR_RESPONSE:
          case IVR_CALL_STATUSES.ACCEPTED_AND_PENDING_TRANSACTION_CONFIRMATION:
            break;
          case IVR_CALL_STATUSES.TRANSACTION_SUCCEEDED:
            clearTimes();
            if (typeof onSuccess === 'function') {
              onSuccess();
            }
            break;
          case IVR_CALL_STATUSES.TRANSACTION_FAILED:
          case IVR_CALL_STATUSES.IVR_REJECTED:
            clearTimes();
            onFailed();
            break;
          case IVR_CALL_STATUSES.IVR_EXPIRED:
            clearTimes();
            (onExpired || onFailed)();
            break;
        }
      } catch (e: any) {
        console.error({checkIVRStatusError: e, message: e.message});
      }
    },
    [bulkId, requestId, onSuccess, onFailed, onExpired, navigation]
  );
  useEffect(() => {
    dispatch(SetIsTabsShowing(false));
  }, []);
  useTimedApiCaller(checkIVRStatus);

  return {
    userMobile,
  };
};

export default useScreenWithIvrController;
