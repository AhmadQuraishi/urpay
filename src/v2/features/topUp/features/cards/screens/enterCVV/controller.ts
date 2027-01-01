import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import API from 'urpay/api';
import { SetToast } from 'urpay/redux/redux.actions';
import { getUserConsumerId, getUserWallets } from 'urpay/redux/redux.selectors';
import AppContext from 'urpay/utils/AppContext';
import { DESTINATION_ROUTE_ADD_MONEY_FLOW } from 'urpay/utils/AppContext';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import { topupUtils } from '../../../../utils';
import { Util } from 'src/util';
import { useTopupContext } from '../../../../context/topupContext';
import { useLimitConsumption } from 'src/hooks/useLimitConsumption';
import { usePreloadAd } from 'src/v2/features/advertisements/hooks/useAdController';

const   useController = () => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const navigation = useNavigation();
  const [submitting, setSubmitting] = useState(false);
  const userWallets = useSelector(getUserWallets);
  const userConsumerId = useSelector(getUserConsumerId);

  const [microSiteURL, setMicroSiteURL] = useState<string | null>(null);
  const initiateResponseRef = useRef<any>();
  const [browserData, setBrowserData] = useState<any>(null);
  const browserDataRef = useRef(browserData);
  const { limit, getConsumption, consumptionLoading } = useLimitConsumption();
  const dailyLimit = limit.totalDailyIncomingRemainingLimit || 0;
  const { cardInfo, amount } = useTopupContext();

  usePreloadAd(PrivateRoutes.DASHBOARD.TOP_UP_ROUTES);

  const {width} = Util.Functions.GetDeviceDimensions();
  const IMAGE_WIDTH = (width - 32) * (105 / 165)
  const IMAGE_HEIGHT = (IMAGE_WIDTH) * (105 / 165)

  useEffect(() => {
    getConsumption(userWallets[0].id, 'INCOMING');
  }, []);

  useEffect(() => {
    browserDataRef.current = browserData;
  }, [browserData]);

  

  const cardNum = cardInfo?.cardNumber;

  const cardNumWithoutSpace = useMemo(() => {
    return cardNum?.replace(/ /g, '');
  }, [cardNum]);

  const cardType = useMemo(() => {
    return Util.Functions.GetCreditCardType(cardNumWithoutSpace || '');
  }, [cardNumWithoutSpace]);
 
  const cardIcon = useMemo(() => {

    switch (cardType) {
      case Util.Constants.CREDIT_CARD_TYPES.MADA:
        return 'MadaLogoCard';
      case Util.Constants.CREDIT_CARD_TYPES.VISA:
        return 'Visa';
      case Util.Constants.CREDIT_CARD_TYPES.MASTER:
        return 'Mastercard';
    }
    return null;
  }, [cardType]);



  const validateTransaction = useCallback(async (values: any) => {
    try {
      setSubmitting(true);
      const response = await API.API_Calls.TopUp.validateCardTopUp({
        amt: amount,
        cardNetwork:
          values.cardHolderName === undefined
            ? topupUtils.GetTxnType(
              values?.savedCardInfo?.maskedCardNumber?.replace('*', '1')
            )
            : topupUtils.GetTxnType(values.cardNumber),
        currency: Util.Constants.CURRENCY,
        walletNum: userWallets[0].id,
      } as any);
      if (response.withError) {
        throw response;
      } else {
        await submitPayment(values, amount);
      }
    } catch (error: any) {
      handleTransactionError(error);
    } finally {
      setSubmitting(false);
    }
  }, [dispatch, t, dailyLimit, amount, userWallets]);

  const handleCVVSubmit = useCallback(async (cvv: string) => {
    setSubmitting(true);
    const cardConfig = topupUtils.CreateCardConfig(cardInfo, cvv);
    try {
      if (cardInfo?.saveCardFlag === 'Y') {
        setSubmitting(false);
      }
      await validateTransaction(cardConfig);
    } catch (error: any) {
      console.error({ handleCVVSubmitError: error, message: error?.message });
    } finally {
      setSubmitting(false);
    }
  }, [validateTransaction, cardInfo]);

  const handleTransactionError = useCallback( (error: any) => {
    setSubmitting(false);
    if (error.errorCode === 'E430221') {
      dispatch(
        SetToast(
          `${t('AddMoney.DailyLMT.ErrorMsg')} ${dailyLimit} ${t('AddMoney.DailyLMT.ErrorMsg3')}`,
          'danger'
        )
      );
    } else {
      dispatch(SetToast(API.getErrorMessage(error.errorCode)?.message, 'danger'));
    }
  }, [dispatch, t, dailyLimit]);



  const goBack = useCallback(() => {
    AppContext.put(DESTINATION_ROUTE_ADD_MONEY_FLOW, null);
    navigation.popToTop();
    navigation.popToTop();
  }, [navigation]);


  const runFirst = `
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
  `;


  const onMessage = useCallback((data: any) => {
    setBrowserData(JSON.parse(data.nativeEvent.data));
  }, []);



  const confirmPayment = useCallback(async () => {
    setSubmitting(true);
    const walletNumber = userWallets[0].id;

    try {
      const confirmResponse = await API.API_Calls.TopUp.confirmCardTopUp({
        txnRefNum: initiateResponseRef.current.body.txnRefNum,
        paymentRefNum: initiateResponseRef.current.body.paymentRefNum,
        amt: initiateResponseRef.current.body.amt,
        currency: Util.Constants.CURRENCIES_LIST.SAR,
        walletNum: walletNumber,
      });
      setSubmitting(false);
      if (
        confirmResponse.withError === true ||
        confirmResponse.body.status !== 'SUCCESS'
      ) {
        dispatch(
          SetToast(API.getErrorMessage(confirmResponse.errorCode)?.message, 'danger')
        );

        return;
      } else {
        (navigation as any).navigate(PrivateRoutes.TOPUP.TOPUP_SUCCESS, {
          amount: amount,
        });
      }
    } catch (e: any) {
      setSubmitting(false);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e)?.message, 'danger'));
    }
  }, [ amount, userWallets, dispatch, t, navigation]);

  const isSavedCard = useMemo(() => {
    return cardInfo?.saveCardFlag === 'Y';
  }, [cardInfo]);

  const submitPayment = useCallback(
    async (cardInfo: any, amount: number) => {
      setSubmitting(true);
      const walletNumber = userWallets[0].id;
      let rowCcv;
      let requestType;
      if (isSavedCard) {
        rowCcv = cardInfo.cvv2;
        requestType = topupUtils.GetTxnType(
          cardInfo.cardNumber.replace('*', '1')
        );
      } else {
        rowCcv = cardInfo.cvv2;
        requestType = topupUtils.GetTxnType(cardInfo.cardNumber);
      }
      const cvv = await Util.Functions.RSAEncryption(rowCcv);

      try {
        let txnRequestType = Util.Functions.GetCreditCardType(
          cardInfo?.cardNumber
        );
        let request = {};
        if (isSavedCard) {
          request = {
            amt: parseFloat(amount.toString()),
            walletNum: walletNumber,
            consumerId: userConsumerId,
            txnRequestType: requestType,
            currency: Util.Constants.CURRENCIES_LIST.SAR,
            savedCardInfo: {
              cardId: cardInfo.cardId,
              cvv2: cvv,
            },
            saveCardFlag: 'Y',
            isSavedCard: true,
            setPrimaryFlag: cardInfo?.isPrimary || false,
            browserLanguage: browserDataRef.current?.browserLanguage,
            browserColorDepth: browserDataRef.current?.browserColorDepth,
            browserScreenHeight: browserDataRef.current?.browserScreenHeight,
            browserScreenWidth: browserDataRef.current?.browserScreenWidth,
            browserJavaEnabled: browserDataRef.current?.browserJavaEnabled,
            browserTZ: browserDataRef.current?.browserTZ,
            jsEnabled: browserDataRef.current?.jsEnabled,
          };
        } else {
          const [cardNum, name] = await Promise.all([
            Util.Functions.RSAEncryption(cardInfo.cardNumber),
            Util.Functions.RSAEncryption(cardInfo.cardHolderName),
          ]);
          console.log('cardInfo.expiry --->', cardInfo);
          let formattedExpiry = topupUtils.convertExpiryDate(cardInfo.expiryDate);
          request = {
            txnRequestType: requestType,
            amt: parseFloat(amount.toString()),
            cardHolderName: name,
            cardNum: cardNum,
            consumerId: userConsumerId,
            walletNum: walletNumber,
            currency: Util.Constants.CURRENCIES_LIST.SAR,
            cvv2: cvv,
            displayNumber: cardInfo.cardNumber.substring(
              cardInfo?.cardNumber?.length - 4,
              cardInfo?.cardNumber?.length
            ),
            type: Util.Constants.TOPUP_TYPES.CREDIT,
            expiryDate: formattedExpiry,
            cardNetwork: Util.Functions.GetCreditCardType(cardInfo?.cardNumber),
            setPrimaryFlag: cardInfo?.isPrimary || false,
            browserLanguage: browserDataRef.current?.browserLanguage,
            browserColorDepth: browserDataRef.current?.browserColorDepth,
            browserScreenHeight: browserDataRef.current?.browserScreenHeight,
            browserScreenWidth: browserDataRef.current?.browserScreenWidth,
            browserJavaEnabled: browserDataRef.current?.browserJavaEnabled,
            browserTZ: browserDataRef.current?.browserTZ,
            jsEnabled: browserDataRef.current?.jsEnabled,
          };
        }
        var initiateResponse =
          await API.API_Calls.TopUp.initiateCardTopUp(request as any);
        setSubmitting(false);
        if (initiateResponse.withError === true) {
          setMicroSiteURL(null);
          dispatch(
            SetToast(API.getErrorMessage(initiateResponse.errorCode)?.message, 'danger')
          );

          return Promise.reject(initiateResponse);
        } else {
          if (
            initiateResponse.body.require3DSecurity === false &&
            (initiateResponse.body.status ===
              Util.Constants.PAYMENT_STATUSES.SUCCESS ||
              initiateResponse.body.status === '3DS_REDIRECT')
          ) {
            //props.onSuccess(validateData.total);
          } else if (
            initiateResponse.body.require3DSecurity === false &&
            (initiateResponse.body.status !=
              Util.Constants.PAYMENT_STATUSES.SUCCESS ||
              initiateResponse.body.status != '3DS_REDIRECT')
          ) {
            dispatch(
              SetToast(API.getErrorMessage(initiateResponse.errorCode)?.message, 'danger')
            );
          } else if (initiateResponse.body.require3DSecurity === true) {
            let microSiteURL = initiateResponse.body.callBack3DSecurityURL;
            microSiteURL = microSiteURL.replace(/amp;/g, '');
            setMicroSiteURL(microSiteURL);
            navigateToBankVerification(microSiteURL);
            initiateResponseRef.current = initiateResponse;

            return Promise.resolve();
          }
        }
      } catch (e: any) {
        setMicroSiteURL(null);
        console.error('makeMicroSiteURL', e);
        setSubmitting(false);
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e)?.message, 'danger'));

        return Promise.reject();
      }
    },
    [userWallets, userConsumerId, dispatch, isSavedCard]
  );

  const closeMicroSite = useCallback((
    isForcedClose: boolean,
    withError?: boolean,
    paymentId?: string
  ) => {
    if (isForcedClose) {
      dispatch(SetToast(t('topUp.messages.2'), 'danger'));
      setMicroSiteURL(null);
      setSubmitting(false);
      return;
    }
    setMicroSiteURL(null);
    confirmPayment();
  }, [dispatch, t, confirmPayment]);

  const navigateToBankVerification = useCallback((url: string) => {
    (navigation as any).navigate(PrivateRoutes.TOPUP.BANK_VERIFICATION, {
      microSiteURL: url,  // ← Use the parameter
      closeMicroSite: closeMicroSite,
      onMessage: onMessage,
      injectedJavaScript: runFirst,
    });
  }, [onMessage, navigation]);

  return {
    t,
    submitting,
    microSiteURL,
    handleCVVSubmit,
    closeMicroSite,
    runFirst,
    onMessage,
    goBack,
    cardInfo,
    amount,
    navigation,
    cardNumWithoutSpace,
    cardIcon,
    IMAGE_WIDTH,
    IMAGE_HEIGHT,
    cardType,
    isSavedCard,
  };
};

export default useController;

