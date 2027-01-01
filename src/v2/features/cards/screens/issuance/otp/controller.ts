import {useDispatch, useSelector} from 'react-redux';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {
  getUserConsumerId,
  getUserMobile,
} from 'urpay/redux/redux.selectors/userDetails.selector';
import {getUserWallets} from 'urpay/redux/redux.selectors/UserDetails/userWallets.selector';
import {useNavigation, useRoute} from '@react-navigation/native';
import API from 'src/api';
import {SetToast} from 'urpay/redux/redux.actions/setToast';
import {useCardsContext} from '../../../context';
import {Util} from 'src/util';
import {CardUtils} from 'src/v2/features/cards/util';
import {useCallback, useMemo} from 'react';

const useCardIssuanceOTPController = () => {
  const {
    currentCard,
    selectedCardType,
    feeDetails,
    vpan,
    requestUUID,
    sourcePage,
    setOnSuccess,
    setOtpRequestID,
    confirmPin,
    addressLine,
  } = useCardsContext();
  const consumerId = useSelector(getUserConsumerId);
  const userWallets = useSelector(getUserWallets);
  const dispatch = useDispatch();

  const navigation = useNavigation();
  const route = useRoute<any>();

  const {isInRegistration} = route.params || {};

  const isRequestingPhysical =
    sourcePage === PrivateRoutes.CARDS.CARDS_SETTINGS;

  const purpose = isRequestingPhysical
    ? Util.Constants.OTP_GENERATION_PURPOSE.PRINTED_PHISICAL_CARD
    : Util.Constants.OTP_GENERATION_PURPOSE.CARD_CHANGE_PIN;

  const applicationAddress = useMemo(() => {
    const city = addressLine?.city || '';
    const buildingNo = addressLine?.buildingNo || '';
    const streetName = addressLine?.streetName || '';
    const additionalNo = addressLine?.additionalNo || '';
    const district = addressLine?.district || '';
    const postalCode = addressLine?.postalCode || '';

    return {
      city,
      addressLine1: `${buildingNo}, ${streetName}`,
      addressLine2: `${additionalNo}, ${district}`,
      postalCode,
    };
  }, [addressLine]);

  const onSuccess = useCallback(() => {
    if (isInRegistration) {
      navigation.navigate(PrivateRoutes.CARDS.REGISTRATION.SUCCESS as never);
    } else {
      navigation.navigate(PrivateRoutes.CARDS.ISSUANCE.SUCCESS as never);
    }
  }, [isInRegistration, navigation]);

  const onRequestPhysicalCopy = useCallback(async () => {
    try {
      const response = await API.API_Calls.CardsV2.physicalCardPrintExecute({
        cardProduct: currentCard?.code,
        externalTransactionId: requestUUID || '',
        feesAmount: {
          currency: feeDetails?.feeAmount.currency || '',
          value: feeDetails?.feeAmount.value || 0,
        },
        vatAmount: {
          currency: feeDetails?.vatAmount.currency || '',
          value: feeDetails?.vatAmount.value || 0,
        },
        vpan: vpan || '',
        walletNumber: userWallets[0].id,
        applicationAddress,
      });
      if (response.withError) {
        throw response;
      }
      onSuccess();
    } catch (e: any) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
    }
  }, [
    currentCard,
    requestUUID,
    feeDetails,
    vpan,
    userWallets,
    applicationAddress,
    onSuccess,
    dispatch,
  ]);

  const onSubmit = useCallback(
    async (isSuccess: boolean) => {
      if (!isSuccess) {
        return;
      }
      try {
        if (isRequestingPhysical) {
          onRequestPhysicalCopy();
          return;
        }
        const encryptedPin = await CardUtils.Functions.EncryptPin(
          confirmPin || ''
        );

        if (!encryptedPin) {
          return;
        }
        const isPhysical = selectedCardType === 'PHYSICAL';

        const body = {
          applicationAddress,
          cardProduct: currentCard?.code,
          cardType: isPhysical ? 'PHYSICAL' : 'VIRTUAL',
          NewPin: encryptedPin,
          userId: consumerId,
          walletNumber: userWallets[0].id,
          productColor: currentCard?.cardDesign,
        };
        const response = await API.API_Calls.CardsV2.cardIssuanceInitiate(body);
        if (response.withError) {
          throw response;
        }

        setOtpRequestID(response.header?.requestId);
        setOnSuccess(onSuccess);
        navigation.navigate(PrivateRoutes.CARDS.ISSUANCE.IVR as never);
      } catch (e: any) {
        dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
      }
    },
    [
      isRequestingPhysical,
      onRequestPhysicalCopy,
      confirmPin,
      applicationAddress,
      selectedCardType,
      currentCard,
      consumerId,
      userWallets,
      setOtpRequestID,
      setOnSuccess,
      onSuccess,
      navigation,
      dispatch,
    ]
  );

  return {onSubmit, purpose};
};

export default useCardIssuanceOTPController;
