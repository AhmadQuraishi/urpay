import { ICellViewProps } from "src/v2/components/molecules/cellView";
import { useCallback, useMemo, useState, useRef, useEffect } from "react";
import { useTheme } from "src/Theme/useTheme";
import { useTopupContext } from "src/v2/features/topUp/context/topupContext";
import { IKeyValViewProps } from "src/v2/components/molecules/KeyValCellView";
import API from "src/api";
import { useDispatch, useSelector } from "react-redux";
import { SetToast } from "urpay/redux/redux.actions/setToast";
import { t } from "i18next";
import { getSavedCards } from "urpay/redux/redux.selectors/SavedCards.selectors/savedCards.selector";
import { StackActions, useNavigation } from "@react-navigation/native";
import { PrivateRoutes } from "src/v2/routes/RoutesList";
import { BUTTON_APPEARANCE } from "src/v2/components/atoms/button/constants";
import { Util } from "urpay/utils";
const useAutoTopupSettingsController = () => {

  const { blanceLimit, amount, autoTopupDetails,cardInfo, setAmount, setBlanceLimit, setAutoTopupDetails, setIsAutoTopup, setAutoTopupAmountRange } = useTopupContext();
  const { AppStylesV2 } = useTheme();
  const [isEnabled, setIsEnabled] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const dispatch = useDispatch();
  const savedCards = useSelector(getSavedCards);
  const navigation = useNavigation();
  const [loading, setLoading] = useState(false);
  // Use refs to always have the latest values
  const amountRef = useRef(amount);
  const blanceLimitRef = useRef(blanceLimit);
  
  useEffect(() => {
    amountRef.current = amount;
    blanceLimitRef.current = blanceLimit;
    getAutoTopupDetails();
  }, [amount, blanceLimit]);
  
  const selectedCard = useMemo(() => {
    return (savedCards || []).find((card) => card.savedCardId ===  cardInfo?.cardId || autoTopupDetails?.cardId === card?.savedCardId);
  }, [savedCards,cardInfo,autoTopupDetails]);

  const isCardDeleted = useMemo(() => {
    // Card is deleted if cardInfo exists but the card is not found in savedCards
    return cardInfo?.cardId && !selectedCard;
  }, [cardInfo, selectedCard,autoTopupDetails]);

  const getAutoTopupDetails = useCallback(async () => {
    try {
        setLoading(true);
        const response = await API.API_Calls.TopUp.GetAutoTopupDetails();
        if (response?.withError) {
            throw response;
        }
        if(response?.body) {
            setAutoTopupAmountRange({
                minWalletAmountLimit: response?.body?.minWalletAmountLimit,
                maxWalletAmountLimit: response?.body?.maxWalletAmountLimit,
                minAutoTopupAmountLimit: response?.body?.minAutoTopupAmountLimit,
                maxAutoTopupAmountLimit: response?.body?.maxAutoTopupAmountLimit,
            });
        }
        if (response?.body?.cardAutoTopUp) {
            // Store the full response including limits
            setAutoTopupDetails({ 
                ...response?.body.cardAutoTopUp,
                minWalletAmountLimit: response?.body?.minWalletAmountLimit,
                maxWalletAmountLimit: response?.body?.maxWalletAmountLimit,
                minAutoTopupAmountLimit: response?.body?.minAutoTopupAmountLimit,
                maxAutoTopupAmountLimit: response?.body?.maxAutoTopupAmountLimit,
            });
            setIsEnabled(response?.body?.cardAutoTopUp?.isCardAutoTopupEnabled || false);
        }
    } catch (error: any) {
        setLoading(false);
        console.error('getAutoTopupDetailsError --->', error);
    } finally {
        setLoading(false);
    }
}, []);

  const amountDetails: ICellViewProps[] = useMemo(() => {
    return [
      {
        id: '1',
        title: { key: 'neoC&P.ConfDD.Label1' },
        amount: blanceLimit || autoTopupDetails?.minimumWalletAmount ,
        currency: 'SAR',
        button:{iconName: 'OutlinedEditPen', onPress: () =>onChangeAmountOrLimit('1',undefined), type: 'icon_button',appearance: BUTTON_APPEARANCE.SMALL},
        amountColor: AppStylesV2.primary,

      },
      {
        id: '2',
        title: { key: 'neoC&P.ConfDD.Label2' },
        amount: amount || autoTopupDetails?.autoTopupAmount ,
        currency: 'SAR',
        button:{iconName: 'OutlinedEditPen', onPress: () =>onChangeAmountOrLimit('2',undefined), type: 'icon_button',appearance: BUTTON_APPEARANCE.SMALL},

        amountColor: AppStylesV2.primary
      },
    ]
  }, [blanceLimit, amount,autoTopupDetails]);


  const cardDetails: IKeyValViewProps[] = useMemo(() => {
    if(!selectedCard) return [];
    
    // Get card network (VISA, MASTERCARD, MADA)
    const numberNoSpace = String(selectedCard?.maskedCardNumber || '').replace(/\s+/g, '');
    const cardType = Util.Functions.GetCreditCardType(numberNoSpace);
    let cardNetwork = 'VISA';
    if (cardType === Util.Constants.CREDIT_CARD_TYPES.MADA) {
      cardNetwork = 'MADA';
    } else if (cardType === Util.Constants.CREDIT_CARD_TYPES.MASTER) {
      cardNetwork = 'MASTERCARD';
    }
    
    // Get card type (Debit/Credit) - default to Debit if not specified
    const cardTypeLabel = selectedCard?.type === 'Credit' ? 'Credit' : 'Debit';
    
    // Extract last 4 digits from maskedCardNumber
    const maskedNumber = selectedCard?.maskedCardNumber || '';
    const lastFourDigits = maskedNumber.replace(/\s+/g, '').slice(-4);
    
    // Format as "VISA Debit (2235)"
    const formattedCardNumber = `${cardNetwork} ${cardTypeLabel} (${lastFourDigits})`;
    
    return  [
      {
        id: '1',
        title: formattedCardNumber,
      },
      {
        id: '2',
        title: selectedCard?.cardAlias || '',
      },
      {
        id: '3',
        title: selectedCard?.cardHolderName || '',
      },
    ];
  }, [amount, selectedCard]);

  const cardIcon = useMemo(() => {
    if (!selectedCard) return null;
    const numberNoSpace = String(selectedCard?.maskedCardNumber || '').replace(/\s+/g, '');
    const type = Util.Functions.GetCreditCardType(numberNoSpace);
    if (type === Util.Constants.CREDIT_CARD_TYPES.MADA) {
      return { name: 'mada-logo-v2', fill: AppStylesV2.primary };
    } else if (type === Util.Constants.CREDIT_CARD_TYPES.MASTER) {
      return { name: 'Mastercard', fill: AppStylesV2.primary };
    } else {
      return { name: 'VisaCard', fill: AppStylesV2.primary };
    }
  }, [selectedCard, AppStylesV2]);

  const onToggleAutoTopup = useCallback(async () => {
    try {
      setSubmitting(true);
      const response = await API.API_Calls.TopUp.UpdateAutoTopup({
        autoTopupAmount: Number(amount || autoTopupDetails?.autoTopupAmount),
        minimumWalletAmount: Number(blanceLimit || autoTopupDetails?.minimumWalletAmount),
        cardId:  cardInfo?.cardId || autoTopupDetails?.cardId || '',
        isCardAutoTopupEnabled: !isEnabled,
      });
      if (response.withError) {
        throw response;
      }
      setIsEnabled(!isEnabled);
      dispatch(
        SetToast(
          isEnabled
            ? t('Topup.Disable.SuccessMsg')
            : t('Topup.enabled.SuccessMsg'),
          'success'
        )
      );
    } catch (e: any) {
      console.error({ onDisableAutoTopupError: e, message: e?.message });
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
    } finally {
      setSubmitting(false);
    }
  }, [amount, blanceLimit, dispatch, isEnabled, cardInfo, autoTopupDetails]);

  const onChangeBalanceLimitOrAmount = useCallback(async () => {
    try {
      setSubmitting(true);
      const response = await API.API_Calls.TopUp.UpdateAutoTopup({
        autoTopupAmount: Number(amountRef.current || autoTopupDetails?.autoTopupAmount),
        minimumWalletAmount: Number(blanceLimitRef.current || autoTopupDetails?.minimumWalletAmount),
        cardId:  cardInfo?.cardId || '',
        isCardAutoTopupEnabled: !isEnabled,
      });
      if (response.withError) {
        throw response;
      }
     
    } catch (e: any) {
      console.error({ onDisableAutoTopupError: e, message: e?.message });
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
    } finally {
      setSubmitting(false);
    }
  }, [autoTopupDetails, cardInfo, isEnabled, dispatch]);

  const onCancelAutoTopup = useCallback(async ()=> {
    try {
      setSubmitting(true);
      const response = await API.API_Calls.TopUp.CancelAutoTopup();
      if (response.withError) {
        throw response;
      }
      dispatch(
        SetToast(t('MinimumBalanceLimit.SuccessMsgDelete.Des1'), 'success')
      );
      navigation.dispatch(StackActions.popToTop());
    } catch (e: any) {
      console.error({ onCancelAutoTopupError: e, message: e?.message });
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
    } finally {
      setSubmitting(false);
    }
  }, [dispatch]);

  const onChangeCard = useCallback(async (card: any) => {
    if (card?.isMitEnabled === 'YES') {
      await onUpdateTopupConfig(card);
    } else {
      setTimeout(() => {
        navigation.navigate(PrivateRoutes.AUTO_TOPUP.CVV as never);
      }, 500);
    }
  }, [cardInfo,isEnabled,amount,blanceLimit,autoTopupDetails,navigation]);

  const onUpdateTopupConfig = useCallback(
    async (card: any) => {
      try {
        setSubmitting(true);
        const response = await API.API_Calls.TopUp.UpdateAutoTopup({
          isCardAutoTopupEnabled:isEnabled,
          cardId: card?.savedCardId,
          autoTopupAmount: Number(amount || autoTopupDetails?.autoTopupAmount),
          minimumWalletAmount: Number( blanceLimit || autoTopupDetails?.minimumWalletAmount),
        } as any);
        if (response.withError) {
          throw response;
        }
      } catch (e: any) {
        console.error({onUpdateTopupConfigError: e, message: e?.message});
        dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
      } finally {
        setSubmitting(false);
      }
    },
    [dispatch, isEnabled, amount, blanceLimit, autoTopupDetails]
  );

  const goToSelectCard = useCallback(async () => {
    setIsAutoTopup(true);
    (navigation as any).navigate(PrivateRoutes.TOPUP.SELECT_CARD as never, { popOnSelect: true ,onSelectCard: onChangeCard});
  }, [navigation, onChangeCard]);



  const onChangeAmountOrLimit = useCallback((id:any,item:any) => {
    if(id === '1'){

      setBlanceLimit( blanceLimit || autoTopupDetails.minimumWalletAmount);
      (navigation as any).navigate(PrivateRoutes.AUTO_TOPUP.LIMIT as never,{popOnNext: true, onSubmitCallback: onChangeBalanceLimitOrAmount });
    } else {
      
      setAmount(amount || autoTopupDetails?.autoTopupAmount);
      (navigation as any).navigate(PrivateRoutes.AUTO_TOPUP.TOPUP_AMOUNT as never,{popOnNext: true, onSubmitCallback: onChangeBalanceLimitOrAmount });
    }
  }, [navigation, amount, blanceLimit, autoTopupDetails, setBlanceLimit, setAmount, onChangeBalanceLimitOrAmount]);

  return (
    {
      isEnabled,
      onToggleAutoTopup,
      amountDetails,
      cardDetails,
      cardIcon,
      onCancelAutoTopup,
      goToSelectCard,
      onChangeAmountOrLimit,
      submitting,
      isCardDeleted,
      loading,
    }
  );
};

export default useAutoTopupSettingsController;