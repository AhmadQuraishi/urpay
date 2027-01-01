//@flow

import getTestId from 'urpay/utils/getTestId';
import {useState} from 'react';
import {useDispatch} from 'react-redux';
import API from '../../../api';

import {SetToast} from 'urpay/redux/redux.actions';

export const useSurveyGetToBeAnswered = () => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<Survey>();

  const getToBeAnswered = async () => {
    setLoading(true);
    try {
      const response = await API.API_Calls.Survey.getToBeAnswered();
      if (response.withError === true) {
        throw response;
      }
      setData(response.body);
      return true;
    } catch (e) {
      console.error('getToBeAnswered', e);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    } finally {
      setLoading(false);
    }
  };

  return {
    getToBeAnsweredLoading: loading,
    data,
    getToBeAnswered,
  };
};
