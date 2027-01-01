import * as React from 'react';
import {useState} from 'react';
import API from '../../../../api';
import {SetToast} from 'urpay/redux/redux.actions';
import {useDispatch} from 'react-redux';
import {Util} from '../../../../util';
import i18n from 'i18next';

export const useGetAutoTopups = () => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState();

  const getTopups = async (familyMemberId) => {
    setLoading(true);
    try {
      const response = await API.API_Calls.Family.getAutoTopups({
        familyMemberId: familyMemberId,
      });
      if (response.withError === true) {
        throw response;
      }
      setData(response.body);
      return response.body;
    } catch (e) {
      console.error('getTopups', e);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    } finally {
      setLoading(false);
    }
  };

  return {
    getTopupsLoading: loading,
    topupsData: data,
    getTopups,
  };
};
