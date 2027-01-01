import { FIELD_TYPES, VALIDATION_TYPES } from "src/v2/components/organisms/formBuilder/constants";
import { useTranslation } from "react-i18next";
import { useCallback, useMemo, useRef, useState } from "react";
import { PrivateRoutes } from "src/routes/RoutesList";
import { CommonActions, useNavigation } from "@react-navigation/native";
import { Util } from "src/util";
import API from "src/api";
import { SetToast } from "src/redux/redux.actions";
import { useDispatch, useSelector } from "react-redux";
import { getSavedCards } from "src/redux/redux.selectors/SavedCards.selectors";
import { topupUtils } from "../../../../utils";
import { useTopupContext } from "../../../../context/topupContext";

const useEnterDetailsManuallyController = () => {
  const { t } = useTranslation();
  const [saveCard, setSaveCard] = useState(false);
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const savedCards = useSelector(getSavedCards);
  const { setCardInfo, cardInfo, setSelectedCardId, route, isAutoTopup } = useTopupContext();

  const config = useMemo(() => {
    return {
      id: 'enterDetailsManually',
      sections: [
        {
          name: 'cardDetails',
          order: 0,
          fields: [
            {
              name: 'cardNumber',
              label: { key: 'neoC&P.CardDT.Label1' },
              type: FIELD_TYPES.CREDIT_CARD,
              required: true,
              order: 0,
              validation: [
                {
                  type: VALIDATION_TYPES.PATTERN,
                  pattern: '^[0-9]+$', // Only allow digits
                  message: 'Card number must contain only digits'
                },
                {
                  type: VALIDATION_TYPES.MIN_LENGTH,
                  value: 16,
                  message: 'Card number must be at least 16 digits'
                },
                {
                  type: VALIDATION_TYPES.MAX_LENGTH,
                  value: 19,
                  message: 'Card number cannot exceed 19 digits'
                },
                {
                  type: VALIDATION_TYPES.CUSTOM,
                  message: t('general.messages.31'),
                  custom: (value: string) =>
                    Util.Functions.GetCreditCardType(value.replace(/\s+/g, '')) !== undefined,
                },
                {
                  type: VALIDATION_TYPES.CUSTOM,
                  message: t('general.messages.36'),
                  custom: (value: string) =>
                    Util.Functions.ValidURPayCard(value.replace(/\s+/g, '')),
                },
              ]

            },
            {
              name: 'cardHolderName',
              label: { key: 'neoC&P.CardDT.Label2' },
              type: FIELD_TYPES.TEXT,
              required: true,
              order: 1,
              validation: [
                {
                  type: VALIDATION_TYPES.PATTERN,
                  pattern: '^[a-zA-Z\\s]*$', // English letters and spaces only
                  message: t('topUp.messages.25'),
                },
              ],
            },
            {
              name: 'expiry',
              label: { key: 'neoC&P.CardDT.Label3' },
              type: FIELD_TYPES.DATE,
              required: true,
              order: 2,
              mode: 'MONTH_YEAR',
              format: 'MM/YYYY',
              validation: [
                {
                  type: VALIDATION_TYPES.MIN_DATE,
                  value: 'now',
                  message: 'Expiry date must be today or later'
                }
              ]
            },
            ...(saveCard || isAutoTopup ? [{
              name: 'cardAlias',
              label: { key: 'neoC&P.CardDT.Label4' },
              type: FIELD_TYPES.TEXT,
              required: true,
              order: 3,
              validation: [
                {
                  type: VALIDATION_TYPES.MAX_LENGTH,
                  value: 30,
                  message: t('general.messages.54', { max: 30 }),
                },
              ],
            },
            {
              name: 'isPrimary',
              type: FIELD_TYPES.SWITCH,
              required: false,
              order: 5,
              options: [
                { label: { key: 'neoC&P.CardDT.Toggle1' }, value: false },
              ]
            },] : []),
          ],
        },
      ],
    }
  }, [saveCard, isAutoTopup, t]);




  // go back to the select-cards screen and pre-select the card that was just saved
  const resetToSelectCards = useCallback((savedCardId?: string) => {
    setSelectedCardId(savedCardId);
    navigation.dispatch((state) => {
      const index = state.routes.findIndex(
        (r) => r.name === PrivateRoutes.TOPUP.SELECT_CARD
      );
      if (index === -1) {
        return CommonActions.navigate(PrivateRoutes.TOPUP.SELECT_CARD);
      }
      return CommonActions.reset({
        ...state,
        routes: state.routes.slice(0, index + 1),
        index,
      });
    });
  }, [navigation, setSelectedCardId]);

  const createSavedCard = useCallback(async (values) => {
    try {
      const cardAlias = values.cardAlias?.trim();
      const encryptedCardNumber = await Util.Functions.RSAEncryption(
        values.cardNumber.replace(/\s+/g, ''));

      const formattedExpiry = topupUtils.convertExpiryDate(values.expiry);
      const [expiryMonth, expiryYear] = formattedExpiry.split('/');
      const response = await API.API_Calls.TopUp.createSavedCard({
        type: 'Credit',
        // the backend requires a primary card, so the first saved card becomes primary
        isPrimary: values?.isPrimary || !topupUtils.DefaultCard(savedCards),
        cardAlias,
        cardNumber: encryptedCardNumber,
        expiryMonth,
        expiryYear: '20' + expiryYear,
        cardHolderName: values.cardHolderName,
      } as any);

      if (response.withError) {
        throw response;
      }

      await topupUtils.GetSavedCards();
      dispatch(SetToast(t('topUp.messages.9'), 'success'));
      if (isAutoTopup) {
        resetToSelectCards(response?.body?.savedCardId);
        return;
      }
      setCardInfo({
        cardNumber: values.cardNumber,
        cardHolderName: values.cardHolderName,
        expiryDate: values.expiry,
        cardAlias,
        isPrimary: values.isPrimary,
      });
      setSelectedCardId(response?.body?.savedCardId);
      (navigation as any).navigate(PrivateRoutes.TOPUP.ENTER_AMOUNT);
    } catch (error: any) {
      dispatch(SetToast(API.getErrorMessage(error.errorCode), 'danger'));
    }
  }, [isAutoTopup, savedCards, resetToSelectCards, setCardInfo, setSelectedCardId, navigation, dispatch, t]);


  const onSubmit = useCallback(async (values: any) => {
    if (saveCard || isAutoTopup) {
      console.log('called saved card', saveCard)
      await createSavedCard(values);
    } else {
      setCardInfo({
        cardNumber: values.cardNumber,
        cardHolderName: values.cardHolderName,
        expiryDate: values.expiry,
        cardAlias: values.cardAlias,
        isPrimary: values.isPrimary,
      });
      if (route === PrivateRoutes.TOPUP.SETTINGS) {
        (navigation as any).navigate(PrivateRoutes.AUTO_TOPUP.LIMIT as never);
      } else {
        (navigation as any).navigate(PrivateRoutes.TOPUP.ENTER_AMOUNT);
      }
    }
  }, [saveCard, isAutoTopup, route, createSavedCard, setCardInfo, navigation]);

  return (
    {
      config,
      saveCard,
      setSaveCard,
      onSubmit,
      isAutoTopup
    }
  );
};

export default useEnterDetailsManuallyController;