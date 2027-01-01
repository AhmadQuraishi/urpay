import getTestId from 'src/util/getTestId';
import * as React from 'react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet } from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import { NativeModules } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

import Env from 'urpay/env';

import api from 'src/api';
import { analytics } from 'src/analytics';
import Loader from 'src/v2/components/atoms/loader';
import { useCardsContext } from '../../../../context';
import { CardUtils } from '../../../../util';
import { SetToast } from 'src/redux/redux.actions';
import { getUserConsumerId } from 'src/redux/redux.selectors';
import { Util } from 'src/util';
import { crashlyticsLogs } from 'src/util/crashlytics';
import { useTheme } from 'src/Theme/useTheme';

import Icon from 'src/v2/components/atoms/media/icon';
import Text from 'src/v2/components/atoms/text';
import View from 'src/v2/components/atoms/view';

import { GetSamsungPayVisaPayloadResType } from '../../../../api/types';
import { AppStylesV2 } from 'src/AppV2.style';

const { SamsungPayModule } = NativeModules;

const SPayButton: React.FC = () => {
  const [loading, setLoading] = useState(false);

  const { AppStylesV2 } = useTheme();

  const MyCardContext = useCardsContext();
  const cardDetails = MyCardContext.cardsDetails || {};
  const vPan = MyCardContext.vpan;

  const isCardNormal = cardDetails?.cardStatus === '00';

  const cardSuffix = cardDetails?.MaskedPan?.slice(-4);
  const isAlreadyAdded = cardDetails?.samsungPayCards?.includes?.(cardSuffix);

  const isMadaCard =
    cardDetails?.productCode === CardUtils.Constants?.CARD_CODE?.MADA;

  const sPayStatusCode = cardDetails?.statusCode;

  const { t } = useTranslation();
  const dispatch = useDispatch();
  const userConsumerId = useSelector(getUserConsumerId);

  const refreshDetails = () => {
    if (vPan) {
      MyCardContext?.getCardDetails(vPan);
    }
  };

  const getVisaPayload =
    async (): Promise<GetSamsungPayVisaPayloadResType | null> => {
      try {
        const config = CardUtils.Functions?.GetSPayConfig();
        if (!config) {
          console.error('Samsung Pay config not available');
          return null;
        }
        const walletDetails = await SamsungPayModule.getWalletInfo(
          config.serviceId || Env.SAMSUNG_SERVICE_ID,
          config.issuerName || Env.SAMSUNG_ISSUER_NAME
        );
        // This static for testing purposes
        const deviceId = walletDetails?.[0];
        const walletUserId = walletDetails?.[1];

        const params: any = {
          CustomerId: userConsumerId,
          UserId: userConsumerId,
          VPAN: vPan || '',
          clientWalletAccountID: walletUserId,
          clientWalletProvider: walletUserId,
          clientDeviceID: deviceId,
          ...(isMadaCard && { scheme: 'MADA' }),
        };

        const response =
          await api.API_Calls.Cards.getWalletPayload(params, 'SamsungWallet');

        if (response.withError) {
          console.error('getWalletPayload', 'withError', response);
          return null;
        }

        return response.body;
      } catch (error) {
        console.error('==SPAY== getWalletPayload', 'catchError', error);
        return null;
      }
    };

  const handleSamsungPayPress = async () => {
    analytics.onButtonPress('AddToSamsungWallet');
    if (sPayStatusCode === 0) {
      setLoading(true);

      const payload = await getVisaPayload();
      crashlyticsLogs(
        `Samsung visaPayload ${payload?.EncryptedPaymentInstrumentJWE || ''}`
      );

      if (!payload?.EncryptedPaymentInstrumentJWE) {
        setLoading(false);
        crashlyticsLogs(
          `Samsung error visaPayload ${payload?.EncryptedPaymentInstrumentJWE || ''}`
        );
        dispatch(SetToast(t('errorCodes.somethingWrong'), 'danger'));
        return;
      }

      try {
        const config = CardUtils.Functions?.GetSPayConfig();
        if (!config) {
          console.error('Samsung Pay config not available');
          setLoading(false);
          dispatch(SetToast(t('errorCodes.somethingWrong'), 'danger'));
          return;
        }
        const response = await SamsungPayModule.addToSamsungPay(
          config.serviceId || Env.SAMSUNG_SERVICE_ID,
          payload.EncryptedPaymentInstrumentJWE,
          isMadaCard ? payload.JWEApp2AppEnrolmentData : null
        );

        if (response) {
          refreshDetails();
          dispatch(SetToast(t('topUp.messages.9'), 'success'));
        } else {
          dispatch(SetToast(t('errorCodes.somethingWrong'), 'danger'));
        }
        setLoading(false);
      } catch (e) {
        crashlyticsLogs(`Samsung error addToSamsungPay ${e}`);
        console.error('addToSamsungPay', e);
        dispatch(SetToast(t('errorCodes.somethingWrong'), 'danger'));
        setLoading(false);
      }
    } else {
      switch (sPayStatusCode) {
        case -3: //SPAY_NOT_READY
          dispatch(SetToast(api.getErrorMessage('ESPAY_NOT_READY'), 'danger'));
          return;
        case -4: //ERROR_SPAY_SETUP_NOT_COMPLETED
          dispatch(
            SetToast(api.getErrorMessage('ESPAY_SETUP_NOT_COMPLETED'), 'danger')
          );
          return;
        case -5: //ERROR_SPAY_APP_NEED_TO_UPDATE
          dispatch(
            SetToast(api.getErrorMessage('ESPAY_APP_NEED_TO_UPDATE'), 'danger')
          );
          return;
        default:
          dispatch(SetToast(t('errorCodes.somethingWrong'), 'danger'));
      }
    }
  };

  if (isAlreadyAdded) {
    return (
      <View style={styles.alreadyAdded}>
        <Icon
          {...getTestId('Icon.fa70c974-8de0-4295-8e25-cfd88a21604d')}
          name={'addToSamsungWallet'}
          width={33}
          height={33}
        />
        <Text label={{ key: 'Added to Samsung Wallet' }} />
      </View>
    );
  }

  return (
    <>
      <TouchableOpacity
        {...getTestId('TouchableOpacity.5cfd6ba1-581e-4ded-a8a0-1165a58afafb')}
        disabled={!isCardNormal}
        onPress={handleSamsungPayPress}
        style={[
          styles.mainButton,
          { opacity: !isCardNormal && !isAlreadyAdded ? 0.4 : 1 },
        ]}>
        <Icon
          {...getTestId('Icon.b7385d72-a4d6-4a98-8563-2a050b99e298')}
          name={'addToSamsungWallet'}
          width={33}
          height={33}
        />
        <Text label={{ key: 'Add to Samsung Wallet' }} color={AppStylesV2.content_inverted} />
        {loading && (
          <Loader
            {...getTestId('Loader.26532f89-9515-4226-8991-beb1e5c18403')}
            size="large"
          />
        )}
      </TouchableOpacity>

    </>
  );
};

const styles = StyleSheet.create({
  mainButton: {
    height: 48,
    flexDirection: 'row',
    gap: 6,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: AppStylesV2.border_radius_16,
    backgroundColor: AppStylesV2.background_dark,
    color: AppStylesV2.content_inverted,
  },
  alreadyAdded: {
    height: 48,
    flexDirection: 'row',
    gap: 6,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: AppStylesV2.border_radius_16,
    backgroundColor: AppStylesV2.neutrals_100
  },
});

export default SPayButton;

