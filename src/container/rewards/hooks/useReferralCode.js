// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useCallback} from 'react';
import {SetToast} from 'urpay/redux/redux.actions';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';
import API from '../../../api';
import Clipboard from '@react-native-clipboard/clipboard';
import {Util} from 'urpay/utils';

type Props = {
  consumerId?: string | null,
};

export const useReferralCode = (): ({
  referralCode: string | null,
  shareReferralCode: () => void,
  copyReferralCode: () => void,
}) => {
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const [referralCode, setReferralCode] = React.useState(null);

  const generateReferralCode = useCallback(async () => {
    setReferralCode(null);
    let details = await API.API_Calls.Transfers.referralCodeGenerate({
      purpose: 'Referral_gift',
    });

    if (details.withError === true) {
      dispatch(SetToast(API.getErrorMessage(details.errorCode), 'danger'));
    } else {
      setReferralCode(details.body.referralCode);
    }
  }, []);

  const shareReferralCode = useCallback(() => {
    Util.Functions.Share(
      t('InviteFriend.shareReferralCodeMessage', {referralCode})
    );
  }, [referralCode]);

  const copyReferralCode = useCallback(() => {
    if (referralCode) {
      Clipboard.setString(referralCode);
      dispatch(SetToast(t('InviteFriend.CodeCopied'), 'success'));
    } else {
      dispatch(SetToast(t('Referral.KidRef.ErrorMsg'), 'danger'));
    }
  }, [referralCode]);

  React.useEffect(() => {
    generateReferralCode();
  }, [generateReferralCode]);

  return {
    referralCode,
    shareReferralCode,
    copyReferralCode,
  };
};
