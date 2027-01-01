import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import API from 'urpay/api';
import { SetToast } from 'urpay/redux/redux.actions';
import { getUserConsumerId, getUserWallets } from 'urpay/redux/redux.selectors';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import { Util } from 'src/util';
import { useTopupContext } from '../../../../../context/topupContext';
import { topupUtils } from 'src/v2/features/topUp/utils';

const useController = () => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const navigation = useNavigation();
  const [submitting, setSubmitting] = useState(false);
  const userWallets = useSelector(getUserWallets);

  const [responseBody, setResponseBody] = useState<any>(null);
  const { cardInfo, autoTopupConfig, amount, blanceLimit } = useTopupContext();
  const { width } = Util.Functions.GetDeviceDimensions();
  const IMAGE_WIDTH = (width - 32) * (105 / 165);
  const IMAGE_HEIGHT = IMAGE_WIDTH * (105 / 165);


  const cardNum = useMemo(() => {
    return  cardInfo?.cardNumber;
  }, [cardInfo]);

  const cardNumWithoutSpace = useMemo(() => {
    return cardNum?.replace(/ /g, '');
  }, [cardNum]);

  const cardType = useMemo(() => {
    return Util.Functions.GetCreditCardType(cardNumWithoutSpace || '');
  }, [cardNumWithoutSpace]);

  const cardIcon = useMemo(() => {
    switch (cardType) {
      case Util.Constants.CREDIT_CARD_TYPES.MADA:
        return 'mada-logo-v2';
      case Util.Constants.CREDIT_CARD_TYPES.VISA:
        return 'Visa';
      case Util.Constants.CREDIT_CARD_TYPES.MASTER:
        return 'Mastercard';
    }
    return null;
  }, [cardType]);

  const runFirst = useMemo(() => `
    let a= true;
      const data ={
        browserLanguage: navigator.language.toString(),
        browserColorDepth: screen.colorDepth.toString(),
        browserScreenHeight: screen.height.toString(),
        browserScreenWidth: screen.width.toString(),
        browserJavaEnabled: navigator.javaEnabled().toString(),
        browserTZ: new Date().getTimezoneOffset().toString(),
        jsEnabled: a.toString(),
      }
      window.ReactNativeWebView.postMessage(JSON.stringify(data))
  
    true;
  `, []);

  const onMessage = useCallback((data: any) => {
    // Browser data handling if needed
    console.log('Browser data:', data);
  }, [responseBody]);

  const createCloseMicroSite = useCallback((responseBodyData: any) => {
    return async (isForcedClose: boolean) => {
      if (isForcedClose) {
        dispatch(SetToast(t('topUp.messages.2'), 'danger'));
        setSubmitting(false);
        return;
      }

      try {
        setSubmitting(true);
        const response = await API.API_Calls.TopUp.ConfirmEnableMIT({
          walletNumber: userWallets[0].id,
          savedCardId: responseBodyData.savedCardId,
          paymentReferenceNumber: responseBodyData.paymentReferenceNumber,
          transactionId: responseBodyData.transactionReferenceId,
          transactionReferenceId: responseBodyData.transactionReferenceId,
        } as any);

        if (response.withError) {
          throw response;
        }
        await onUpdateTopupConfig();
      } catch (e: any) {
        console.error({ onConfirmEnableMITError: e, message: e?.message });
        dispatch(SetToast(API.getErrorMessage(e.errorCode)?.message, 'danger'));
      } finally {
        setSubmitting(false);
      }
    };
  }, [dispatch, t, userWallets, navigation]);


  const onUpdateTopupConfig = async () => {
    try {
      setSubmitting(true);
      const response = await API.API_Calls.TopUp.UpdateAutoTopup({
        isCardAutoTopupEnabled: autoTopupConfig?.isCardAutoTopupEnabled ?? true,
        cardId: cardInfo?.cardId || '',
        autoTopupAmount: Number(amount) || autoTopupConfig?.autoTopupAmount,
        minimumWalletAmount: Number(blanceLimit) || autoTopupConfig?.minimumWalletAmount,
      });
      if (response.withError) {
        throw response;
      }
      navigation.navigate(PrivateRoutes.AUTO_TOPUP.SUCCESS as never);
    } catch (e: any) {
      console.error({ onUpdateTopupConfigError: e, message: e?.message });
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
    } finally {
      setSubmitting(false);
    }
  };

  const handleCVVSubmit = useCallback(async (cvv: string) => {
    try {
      setSubmitting(true);
      const cardId = cardInfo?.cardId;
      const cardNumber = cardInfo?.cardNumber?.replace?.(/\s+/g, '');
      const cvv2 = await Util.Functions.RSAEncryption(cvv);
      const cardNetwork = Util.Functions.GetCreditCardType(
        cardId ? cardInfo?.cardNumber?.replace('*', '1') || '' : cardNumber || ''
      );

      const params: any = {
        cardNetwork: cardNetwork,
        walletNumber: userWallets[0].id,
        saveCardFlag: true,
      };

      if (cardId) {
        params.savedCardInfo = {
          cardId,
          cvv2,
        };
      } else {
        const { cardAlias, cardHolderName, isPrimary, expiryDate } = cardInfo || {};
        let formattedExpiry = topupUtils.convertExpiryDate(expiryDate || '');
        const [expiryMonth, expiryYear] = formattedExpiry.split('/');

        console.log('card number ----', cardNumber);
        params.CardInfo = {
          cvv2,
          expiryMonth: expiryMonth,
          expiryYear: '20' + expiryYear,
          // cardAlias: cardAlias || '',
          cardHolderName,
          isPrimary: isPrimary || false,
          type: 'Credit',
          cardSuffix: cardNumber?.slice(-4) || '',
          cardNumber: await Util.Functions.RSAEncryption(cardNumber || ''),
        };
      }
      const response = await API.API_Calls.TopUp.InitiateEnableMIT(params);
      if (response.withError) {
        throw response;
      }
      console.log('response', response);

      setResponseBody(response.body || {});

      // Navigate to bank verification
      (navigation as any).navigate(PrivateRoutes.TOPUP.BANK_VERIFICATION, {
        microSiteURL: response.body.secure3DCallbackURL,
        closeMicroSite: createCloseMicroSite(response.body || {}),
        onMessage: onMessage,
        injectedJavaScript: runFirst,
      });
    } catch (e: any) {
      console.log('error ----', e);
      dispatch(SetToast(API.getErrorMessage(e.errorCode)?.message, 'danger'));
    } finally {
      setSubmitting(false);
    }
  }, [cardInfo, userWallets, dispatch, navigation, createCloseMicroSite, onMessage, runFirst]);

  const goBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const isSavedCard = useMemo(() => {
    return cardInfo?.saveCardFlag === 'Y';
  }, [cardInfo]);

  return {
    t,
    submitting,
    handleCVVSubmit,
    goBack,
    cardInfo,
    cardNumWithoutSpace,
    cardIcon,
    IMAGE_WIDTH,
    IMAGE_HEIGHT,
    cardType,
    isSavedCard,
  };
};

export default useController;
