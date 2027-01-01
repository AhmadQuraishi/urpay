
import getTestId from 'urpay/utils/getTestId';
import {useState} from 'react';
import {useDispatch} from 'react-redux';
import type {SurveyContextDataType} from '../index';

import API from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions';

export const useSurveySaveAnswer = () => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState();

  const saveAnswer = async (requestData: SurveyContextDataType) => {
    setLoading(true);
    try {
      const response = await API.API_Calls.Survey.saveAnswer({...requestData});
      if (response.withError === true) {
        throw response;
      }
      setData(response.body);
      return true;
    } catch (e) {
      console.error('saveAnswer', e);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    } finally {
      setLoading(false);
    }
  };

  return {
    saveAnswerLoading: loading,
    data,
    saveAnswer,
  };
};
