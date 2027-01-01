import * as React from 'react';
import {useState} from 'react';
import API from '../../../../api';
import {SetToast} from 'urpay/redux/redux.actions';
import {useDispatch} from 'react-redux';
import type {AutoTopupModalContextData} from '../autoTopupModal';

export const useTopupDelete = () => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);

  const deleteAutoTopup = async (contextData: AutoTopupModalContextData) => {
    setLoading(true);
    try {
      const response = await API.API_Calls.Family.deleteAutoTopup({
        ...contextData,
      });
      if (response.withError === true) {
        throw response;
      }

      return response;
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return {
    deleteAutoTopupLoading: loading,
    deleteAutoTopup,
  };
};
