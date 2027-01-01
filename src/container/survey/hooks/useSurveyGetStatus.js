
import getTestId from 'urpay/utils/getTestId';
import {useState} from 'react';
import {useDispatch} from 'react-redux';
import type {SurveyContextDataType} from '../index';
import type {Survey} from '../../../api/survey.types';

import API from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions';

export const useSurveyGetStatus = () => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState();

  const getStatus = async (
    requestData: SurveyContextDataType,
    suppressError = false,
  ): Survey => {
    setLoading(true);
    try {
      const response = await API.API_Calls.Survey.getStatus({...requestData});
      if (response.withError === true) {
        throw response;
      }
      setData(response.body);
      return response.body;
    } catch (e) {
      console.error('getStatus', e);
      !suppressError &&
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    } finally {
      setLoading(false);
    }
  };

  return {
    getStatusLoading: loading,
    data,
    getStatus,
  };
};
