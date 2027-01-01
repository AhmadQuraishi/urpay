import * as React from 'react';
import {useState} from 'react';
import API from '../../../../api';
import {SetToast} from 'urpay/redux/redux.actions';
import {useDispatch} from 'react-redux';
import type {AutoTopupModalContextData} from '../autoTopupModal';
import type {UpdateAutoTopup} from '../autoTopupModal';

export const useTopupUpdate = () => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);

  const updateAutoTopup = async (data: UpdateAutoTopup) => {
    setLoading(true);
    try {
      const response = await API.API_Calls.Family.updateAutoTopup(data);
      if (response.withError === true) {
        throw response;
      }

      return true;
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return {
    updateAutoTopupLoading: loading,
    updateAutoTopup,
  };
};
