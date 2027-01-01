import { useDispatch, useSelector } from 'react-redux';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import { getUserConsumerId } from 'urpay/redux/redux.selectors/userDetails.selector';
import { getUserWallets } from 'urpay/redux/redux.selectors/UserDetails/userWallets.selector';
import { useNavigation } from '@react-navigation/native';
import API from 'src/api';
import { SetToast } from 'urpay/redux/redux.actions/setToast';
import { useCardsContext } from '../../../context';
import { CardUtils } from 'src/v2/features/cards/util';
import { useCallback } from 'react';
import { CardIssuanceReqType } from 'src/v2/features/cards/api/cards.types';
import { ISSUANCE_TYPE } from 'src/v2/features/cards/util/constants';
import { Util } from 'src/util';

const useBraceletOTPController = () => {
  const {
    currentCard,
    braceletColor,
    addressLine,
    setOnSuccess,
    setOtpRequestID,
    confirmPin,
    issuanceType,
    vpan,
    cardsDetails,
  } = useCardsContext();
  const consumerId = useSelector(getUserConsumerId);
  const userWallets = useSelector(getUserWallets);
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();

  const purpose =
    issuanceType === ISSUANCE_TYPE.NFC_ACTIVATION
      ? Util.Constants.OTP_GENERATION_PURPOSE.CARD_ACTIVATION
      : Util.Constants.OTP_GENERATION_PURPOSE.CARD_CHANGE_PIN;

  const onIssueBracelet = useCallback(async () => {
    try {
      const params: CardIssuanceReqType = {
        cardProduct: currentCard?.code,
        cardType: 'PHYSICAL',
        userId: consumerId,
        walletNumber: userWallets[0].id,
        productColor: braceletColor?.value!,
        applicationAddress: {
          city: addressLine?.city || '',
          addressLine1: `${addressLine?.buildingNo ?? ''}, ${
            addressLine?.streetName ?? ''
          }`,
          addressLine2: `${addressLine?.additionalNo ?? ''}, ${
            addressLine?.district ?? ''
          }`,
          postalCode: addressLine?.postalCode || '',
        },
      };
      const response = await API.API_Calls.CardsV2.cardIssuance(params);
      if (response.withError) {
        throw response;
      }
      navigation.navigate(PrivateRoutes.CARDS.BRACELET.SUCCESS);
    } catch (e: any) {
      console.log({ onIssueBraceletError: e, message: e?.message });
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
    }
  }, []);

  const onInitiateLinking = useCallback(async () => {
    try {
      const encryptedPin = await CardUtils.Functions?.EncryptPin(
        confirmPin || ''
      );
      const response = await API.API_Calls.CardsV2.linkingInitiate({
        walletNumber: userWallets[0]?.id,
        cardProduct: currentCard?.code,
        NewPin: encryptedPin!,
      });
      if (response.withError) {
        throw response;
      }
      setOtpRequestID(response.header?.requestId);
      setOnSuccess(() =>
        navigation.navigate(PrivateRoutes.CARDS.ISSUANCE.SUCCESS as never)
      );
      navigation.navigate(PrivateRoutes.CARDS.ISSUANCE.IVR as never);
    } catch (e: any) {
      console.log({ onInitiateIssuanceError: e, message: e?.message });
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
    }
  }, []);

  const onActivateBracelet = useCallback(async () => {
    try {
      const randomKey = Util.Functions.GenerateRandomKey(16);
      const encryptedData = await Util.Functions.RSAEncryption(
        randomKey.base64Key,
        'cardsEncryption'
      );
      API.setHeaderData({
        // cardsToken: MyCardContext?.VPanListToken.current,
        cardEncryption: encryptedData,
      });
      const encryptedPin = await CardUtils?.Functions?.EncryptPin(confirmPin!);
      let params: any = {
        walletNumber: userWallets[0].id,
        cardInfo: {
          Vpan: vpan,
          ExpiryDate: cardsDetails?.expiryDate,
        },
        NewPin: encryptedPin!,
      };
      const response = await API.API_Calls.CardsV2.cardActivationInitiate(
        params
      );
      if (response.withError) {
        throw response;
      }
    } catch (e: any) {
      console.error('cardActivationError', e);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  }, []);

  const onRequestIssuance = useCallback(async () => {
    if (issuanceType === ISSUANCE_TYPE.NEW_BRACELET) {
      await onIssueBracelet();
    } else if (issuanceType === ISSUANCE_TYPE.LINK_BRACELET) {
      await onInitiateLinking();
    } else if (issuanceType === ISSUANCE_TYPE.NFC_ACTIVATION) {
      await onActivateBracelet();
    }
  }, [issuanceType, onInitiateLinking, onIssueBracelet, onActivateBracelet]);

  const onSubmit = useCallback(
    async (isSuccess: boolean) => {
      if (!isSuccess) {
        return;
      }
      await onRequestIssuance();
    },
    [onRequestIssuance]
  );

  return { purpose, onSubmit };
};

export default useBraceletOTPController;
