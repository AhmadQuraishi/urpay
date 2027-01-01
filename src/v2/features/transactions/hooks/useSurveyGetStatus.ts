import {useState, useMemo, useCallback} from 'react';
import {useDispatch} from 'react-redux';
import API from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions';
import {
  Survey,
  SurveyContextDataType,
} from 'src/v2/features/transactions/apis/transactions.types';

export const useSurveyGetStatus = () => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState<boolean>(false);
  const [data, setData] = useState<Survey | null>(null);

  const api = useMemo(
    () => ({
      survey: API.API_Calls.Survey,
    }),
    []
  );

  const getStatus = useCallback(
    async (
      requestData: SurveyContextDataType,
      suppressError = false
    ): Promise<Survey | null> => {
      setLoading(true);
      try {
        const response = await api.survey.getStatus({...requestData});

        if (response.withError || !response.body) {
          throw response;
        }

        setData(response.body);
        return response.body;
      } catch (e: any) {
        console.error('getStatus error:', e);
        if (!suppressError) {
          dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        }
        return null;
      } finally {
        setLoading(false);
      }
    },
    [api.survey, dispatch]
  );

  return {
    getStatusLoading: loading,
    data,
    getStatus,
  };
};
