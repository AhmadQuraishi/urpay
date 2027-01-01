// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';

import API from '../../../api';
import {SetToast} from 'urpay/redux/redux.actions';

export const useReferralDetails = (): {
  users: {count: 0, amount: 0},
  submitting: boolean,
} => {
  const {t} = useTranslation();
  const dispatch = useDispatch();

  const [users, setUsers] = React.useState({count: 0, amount: 0});
  const [submitting, setSubmitting] = React.useState(false);

  const getReferralDetails = React.useCallback(async () => {
    setSubmitting(true);
    try {
      const details = await API.API_Calls.Transfers.referralGiftsHistory({
        latestOnly: true,
      });
      if (details.withError === true) {
        dispatch(SetToast(API.getErrorMessage(details.errorCode), 'danger'));
        setSubmitting(false);
        return;
      } else {
        const userDetails = {
          count: details.body?.totalRefererGiftsCount,
          amount: details.body?.totalRefererGiftsAmount,
        };
        setUsers(userDetails);
        setSubmitting(false);
      }
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      setSubmitting(false);
      return;
    }
  }, []);

  React.useEffect(() => {
    getReferralDetails();
  }, [getReferralDetails]);

  return {users, submitting};
};
