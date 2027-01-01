import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { useCardsContext } from '../../../context';
import { useCallback, useMemo, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  getUserConsumerId,
  getUserConsumerName,
  getUserWallets,
} from 'urpay/redux/redux.selectors';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import API from 'src/api';
import languageUtil from 'urpay/utils/languageUtil';
import { SetToast } from 'urpay/redux/redux.actions';
import { CARD_CODE } from 'src/v2/features/cards/util/constants';
import { useCardsContent } from 'src/v2/features/cards/hooks/useCardsContent';

const useCardIssuanceConfirmationController = () => {
  const {
    currentCard,
    selectedCardType,
    addressLine,
    sourcePage,
    setFeeDetails,
    feeDetails,
    setRequestUUID,
    braceletColor,
  } = useCardsContext();
  const [isAccepted, setIsAccepted] = useState(false);

  const navigation = useNavigation();
  const [loading, setLoading] = useState(false);

  const [isError, setIsError] = useState(false);

  const consumerId = useSelector(getUserConsumerId);
  const userWallets = useSelector(getUserWallets);
  const consumerName = useSelector(getUserConsumerName);
  const [currency, setCurrency] = useState('SAR');
  const dispatch = useDispatch();
  const [totalAmount, setTotalAmount] = useState(0);
  const lastValidatedKey = useRef<string>('');

  const content = useCardsContent('CONFIRMATION');

  const pop = useCallback(() => {
    navigation.goBack();
  }, []);

  const cardDetails = useMemo(() => {
    const data = [
      {
        id: '2',
        title: content.holderName,
        subtitle: languageUtil.translate(consumerName),
      },
    ];
    if (currentCard?.code === CARD_CODE.BRACELET) {
      data.unshift({
        id: '1',
        title: { key: 'neopC&P.BraceAmount.Label1' },
        subtitle: { key: braceletColor?.label },
      });
    } else {
      data.unshift({
        id: '1',
        title: { key: 'neopCards.MadaConf.Label1' },
        subtitle: { key: currentCard?.title },
      });
    }
    return data;
  }, [currentCard, consumerName, braceletColor]);

  const amountDetails = useMemo(() => {
    return [
      {
        id: '2',
        title: { key: 'neopCards.MadaConf.Label4' },
        amount: feeDetails?.feeAmount?.value.toString(),
        currency: feeDetails?.feeAmount?.currency.toString(),
      },
      {
        id: '3',
        title: { key: 'neopCards.MadaConf.Label5' },
        amount: feeDetails?.vatAmount?.value.toString(),
        currency: feeDetails?.vatAmount?.currency.toString(),
      },
      {
        id: '4',
        title: { key: 'neopCards.MadaConf.Label6' },
        amount: totalAmount.toString(),
        currency: feeDetails?.feeAmount?.currency.toString(),
      },
    ];
  }, [feeDetails, totalAmount]);

  const shortAddress = useMemo(() => {
    const buildingNo = addressLine?.buildingNo || '';
    const streetName = addressLine?.streetName || '';
    const district = addressLine?.district || '';
    const additionalNo = addressLine?.additionalNo || '';
    const postalCode = addressLine?.postalCode || '';

    return [buildingNo, streetName, additionalNo, district, postalCode]
      .filter(Boolean)
      .join(', ');
  }, [addressLine]);

  const deliveryDetails = useMemo(() => {
    return [
      {
        id: '1',
        title: { key: 'neopCards.MadaDelivery.City' },
        subtitle: addressLine?.city,
      },
      {
        id: '2',
        title: { key: 'neopC&P.DelivAdd.Label7' },
        subtitle: shortAddress,
      },
    ];
  }, [addressLine?.city, shortAddress]);

  const validateCardIssuance = useCallback(async () => {
    if (!currentCard?.code || !userWallets?.length) {
      return;
    }

    try {
      setIsError(false);
      setLoading(true);
      const walletNumber = userWallets[0].id;
      let fee;
      if (sourcePage === PrivateRoutes.CARDS.CARDS_SETTINGS) {
        let requestBody = {
          cardProduct: currentCard?.code || '',
          feesAmount: {
            currency: 'sar',
          },
          vatAmount: {
            currency: 'sar',
          },
          walletNumber,
        };
        let response = await API.API_Calls.CardsV2.physicalCardPrintValidate(
          requestBody
        );
        if (response.withError) {
          throw response;
        }
        setRequestUUID(response?.requestId);
        fee = response?.body?.fees?.[0] || {};
      } else {
        let requestBody = {
          cardProduct: currentCard?.code || '',
          cardType: selectedCardType
            ? selectedCardType === 'DIGITAL'
              ? 'VIRTUAL'
              : 'PHYSICAL'
            : '',
          walletNumber,
          consumerId,
          productColor: currentCard?.cardDesign,
        };
        const response = await API.API_Calls.CardsV2.cardIssuanceValidate(
          requestBody
        );
        if (response.withError) {
          throw response;
        }
        fee = response?.body?.fees?.[0] || {};
      }
      setIsError(false);
      setTotalAmount(fee?.feeAmount?.value + fee?.vatAmount?.value);
      setCurrency(fee?.feeAmount?.currency);
      setFeeDetails(fee);
    } catch (e: any) {
      if (e.errorCode === API.CONSTANTS.ERRORS.INSUFFICIENT_BALANCE) {
        const fee = e?.body?.fees?.[0] || {};
        setFeeDetails(fee);
        setCurrency(fee?.feeAmount?.currency);
        setTotalAmount(fee?.feeAmount?.value + fee?.vatAmount?.value);
      } else {
        console.log('e', e);
        setIsError(true);
        dispatch(
          SetToast(API.getErrorMessage(e.errorCode, e as any), 'danger')
        );
      }
    } finally {
      setLoading(false);
    }
  }, [
    sourcePage,
    currentCard,
    selectedCardType,
    userWallets,
    consumerId,
    setRequestUUID,
    setFeeDetails,
    dispatch,
  ]);

  // Extract primitive values to avoid object reference changes
  const cardCode = currentCard?.code;
  const walletId = userWallets?.[0]?.id;

  useFocusEffect(
    useCallback(() => {
      if (!cardCode || !walletId) {
        return;
      }

      const validationKey = `${cardCode}-${walletId}-${selectedCardType}-${sourcePage}`;
      if (lastValidatedKey.current === validationKey) {
        return;
      }

      lastValidatedKey.current = validationKey;
      validateCardIssuance();
    }, [cardCode, walletId, selectedCardType, sourcePage])
  );

  const onSubmit = useCallback(() => {
    const nextScreen =
      currentCard?.code === CARD_CODE.BRACELET
        ? PrivateRoutes.CARDS.BRACELET.OTP
        : sourcePage === PrivateRoutes.CARDS.CARDS_SETTINGS
        ? PrivateRoutes.CARDS.ISSUANCE.OTP
        : PrivateRoutes.CARDS.ISSUANCE.SET_PIN;

    navigation.navigate(nextScreen as never);
  }, [navigation, sourcePage]);

  return {
    feeDetails,
    isAccepted,
    setIsAccepted,
    loading,
    onSubmit,
    cardDetails,
    amountDetails,
    addressLine,
    deliveryDetails,
    selectedCardType,
    pop,
    totalAmount,
    currency,
    isError,
  };
};

export default useCardIssuanceConfirmationController;
