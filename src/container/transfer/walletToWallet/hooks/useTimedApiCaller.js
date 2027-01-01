import {useEffect} from 'react';

const IVR_CALL_STATUSES = {
  TRANSACTION_SUCCEEDED: 'TRANSACTION_SUCCEEDED',
  IVR_REJECTED: 'IVR_REJECTED',
  TRANSACTION_FAILED: 'TRANSACTION_FAILED',
  PENDING_IVR_RESPONSE: 'PENDING_IVR_RESPONSE',
};

const useTimedApiCaller = (apiCall) => {
  useEffect(() => {
    const callApi = async () => {
      apiCall(clearTimes);
    };

    let intervalId;
    const startIntervals = () => {
      intervalId = setInterval(callApi, 20 * 1000);
      callApi();
    };

    const intervals = [5, 15, 30, 50];
    const timeouts = intervals.map((interval, index) =>
      setTimeout(
        index === intervals.length - 1 ? startIntervals : callApi,
        interval * 1000
      )
    );

    function clearTimes() {
      timeouts.forEach(clearTimeout);
      clearInterval(intervalId);
    }

    return clearTimes;
  }, []);
};

export default useTimedApiCaller;
