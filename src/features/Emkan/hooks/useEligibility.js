//@flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useCallback, useState} from 'react';

import {SetToast} from 'urpay/redux/redux.actions';
import {useDispatch} from 'react-redux';
import API from '../../../api';
import {useTranslation} from 'react-i18next';
import type {EmkanContext} from '../types';
import type {EmkanEligibilityStatus} from '../api/query/getEmkanEligibility/quryType';

type ReturnType = {
  eligibility: EmkanEligibilityStatus | null,
  getEligibility: () => Promise<boolean | EmkanEligibilityStatus>,
  eligibilityLoading: boolean,
};

export const useEligibility = (): ReturnType => {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const [eligibility, setEligibility] = useState<EmkanEligibilityStatus | null>(
    null,
  );

  const getEligibility = useCallback(async () => {
    try {
      setLoading(true);
      let eligibility =
        await API.API_Calls.EmkanAPI.EMKAN_API_Calls.GetEmkanEligibility.getEmkanEligibility();

      if (eligibility.withError) {
        dispatch(
          SetToast(API.getErrorMessage(eligibility.errorCode), 'danger'),
        );
        setEligibility(null);
        return false;
      } else {
        setEligibility(eligibility?.body?.eligibilityStatus.toString());
        return eligibility?.body?.eligibilityStatus.toString();
      }
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      setEligibility(null);
      return false;
    } finally {
      setLoading(false);
    }
  }, [dispatch, t]);

  return {eligibility, getEligibility, eligibilityLoading: loading};
};
