// @flow
import React from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/native';
import {useState} from 'react';
import {useTranslation} from 'react-i18next';

import API from 'src/api';
import {SetToast} from 'src/redux/redux.actions';
import {getUserConsumerId, getUserMobile} from 'src/redux/redux.selectors';
import {Util} from 'src/util';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {useCardsContext} from '../../../../context';

interface UseChangePinVerificationControllerProps {
  newPin: string;
  vPan: string;
  onSuccess?: () => void;
  onError?: (error: any) => void;
}

export const useChangePinVerificationController = ({
  newPin,
  vPan,
  onSuccess,
  onError,
}: UseChangePinVerificationControllerProps) => {
  const [loading, setLoading] = useState(false);
  const [forceResend, setForceResend] = useState(false);

  const {t} = useTranslation();
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const userMobile = useSelector(getUserMobile);
  const userConsumerId = useSelector(getUserConsumerId);
  const {onRefresh} = useCardsContext();

  // OTP reference is managed by ScreenWithOTP component

  const onSubmit = async (otpResponse) => {
    // otpResponse contains the validated OTP response body
    try {
      setLoading(true);

      // The OTP token should already be set in headers by ScreenWithOTP
      // Now proceed with PIN change
      const randomKey = Util.Functions.GenerateRandomKey(16);
      const encryptedData = await Util.Functions.RSAEncryption(
        randomKey.base64Key,
        'cardsEncryption'
      );
      const encryptedNewPin = (Util.Functions.AESEncryption as any)(
        newPin,
        randomKey.base64Key
      );

      API.setHeaderData({cardEncryption: encryptedData});

      const response = await API.API_Calls.CardsV2.cardPinManage({
        vPan: vPan,
        oldPin: '',
        newPin: encryptedNewPin,
        customerCode: userConsumerId,
      } as any);

      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      } else {
        dispatch(SetToast(t('cards.messages.6'), 'success'));

        // Refresh cards data after successful PIN change
        if (onRefresh) {
          await onRefresh();
        }

        (navigation as any).navigate(PrivateRoutes.CARDS.SETTINGS.SUCCESS, {
          titleKey: 'neoC&P.PINC.SuccessMsgTitle',
          messageKey: 'cards.messages.6',
          iconName: 'thumbUp',
        });
        onSuccess?.();
      }
    } catch (e: any) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      onError?.(e);
    } finally {
      setLoading(false);
    }
  };

  return {
    onSubmit,
    loading,
    forceResend,
  };
};
