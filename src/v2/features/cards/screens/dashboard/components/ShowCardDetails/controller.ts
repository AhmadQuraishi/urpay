import { Util } from 'src/util';
import Keychain from 'react-native-keychain';
import { t } from 'i18next';
import { useCardsContext } from '../../../../context';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigation } from '@react-navigation/core';

import API from 'src/api';
import { SetToast } from 'src/redux/redux.actions';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';

export const useController = () => {
  const { setCanViewCardDetails, setSecurityInfo, securityInfo, vpan } =
    useCardsContext();

  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  const navigation = useNavigation();

  const checkCanViewCardDetails = async () => {
    if (securityInfo) {
      setCanViewCardDetails(false);
      setSecurityInfo(null);
      return;
    }
    const cred = await Util.Functions.BioAuthentication({
      accessControl: Keychain.ACCESS_CONTROL.BIOMETRY_CURRENT_SET,
      authenticationPrompt: { title: t('general.biometricLogin') },
      accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED,
      authenticationType: Keychain.AUTHENTICATION_TYPE.BIOMETRICS,
    });
    if (cred) {
      getConsumerPrivilege(cred.password);
    } else {
      (navigation as any).navigate(
        PrivateRoutes.CARDS.CARD_INFO.PASSCODE_VERFICATION
      );
    }
  };

  const getConsumerPrivilege = async (
    passcode: string,
    popOnSuccess: boolean = false
  ) => {
    setLoading(true);
    try {
      let consumerCode = await API.API_Calls.Authentication.consumerPrivilege({
        password: passcode,
      });
      if (consumerCode.withError === true) {
        setLoading(false);
        dispatch(
          SetToast(API.getErrorMessage(consumerCode.errorCode), 'danger')
        );
      } else {
        // setLoading(false);
        return await callAPI(vpan!, popOnSuccess);
      }
    } catch (e: any) {
      setLoading(false);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };

  const callAPI = async (cardId: string, popOnSuccess: boolean = false) => {
    setLoading(true);
    try {
      const randomKey = Util.Functions.GenerateRandomKey(16);
      const encryptedData = await Util.Functions.RSAEncryption(
        randomKey.base64Key,
        'cardsEncryption'
      );
      API.setHeaderData({ cardEncryption: encryptedData });
      const response = await API.API_Calls.CardsV2.getCardsEmbossingInfo({
        vpan: cardId,
      });
      if (response.withError === true) {
        setLoading(false);
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      } else {
        let obj = {};
        for (const val in response.body) {
          if (!response.body[val]) {
            continue;
          }
          obj[val] = Util.Functions.DecryptCardInformation(
            response.body[val],
            randomKey.key,
            false
          );
        }
        setLoading(false);

        setCanViewCardDetails(true);
        setSecurityInfo(obj);

        if (popOnSuccess) {
          navigation.goBack();
        }
      }

      return response.withError;
    } catch (e: any) {
      setLoading(false);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }

    return false;
  };

  return {
    getConsumerPrivilege,
    checkCanViewCardDetails,
    loading,
  };
};

export default useController;
