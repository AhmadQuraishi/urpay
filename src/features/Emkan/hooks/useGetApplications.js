import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {SetToast} from 'urpay/redux/redux.actions';
import {useCallback, useState} from 'react';
import {useDispatch} from 'react-redux';
import API from '../../../api';
import {useTranslation} from 'react-i18next';

export const useGetApplications = () => {
  const [loading, setLoading] = useState(false);
  const [applications, setApplications] = useState(null);
  const dispatch = useDispatch();
  const {t} = useTranslation();

  const getApplications = useCallback(async () => {
    try {
      setLoading(true);
      let applications =
        await API.API_Calls.EmkanAPI.EMKAN_API_Calls.GetApplications.getApplications();
      if (applications.withError) {
        dispatch(
          SetToast(
            t(applications.errorCode, t('errorCodes.somethingWrong')),
            'danger',
          ),
        );
        return;
      }
      setApplications(applications.body);
      return applications.body;
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    } finally {
      setLoading(false);
    }
  }, [dispatch, t]);

  return {
    loading,
    getApplications,
    applications,
    eligibleForNewApplication: !!applications?.canSubmitNewApplication,
  };
};
