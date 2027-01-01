import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { DeviceEventEmitter } from 'react-native';
import API from 'src/api';
import { SetToast } from 'urpay/redux/redux.actions';
import { getUserConsumerId } from 'urpay/redux/redux.selectors';
import { Util } from 'src/util';
import { CARD_CODE, CARD_TYPE, Constants } from '../../util/constants';
import { useTranslation } from 'react-i18next';
import { CardUtils } from '../../util';
import { AVATAR_SIZES } from 'src/v2/components/atoms/avatar/constants';
import { getUserWallets } from 'urpay/redux/redux.selectors';
import { useCardsContext } from '../../context';

import { useNavigation } from '@react-navigation/native';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import { useTheme } from 'src/Theme/useTheme';
import { ResponseBody } from 'src/v2/features/dashboard/items/sections/urpaySection/types';

const useCardsDashboardController = ({
  index,
  vPan: targetVPan,
}: {
  index: number;
  vPan?: string;
}) => {
  const navigation = useNavigation<any>();
  const { AppStylesV2 } = useTheme();

  const cardConstants = new Constants();
  const VPanListToken = React.useRef<string | null>(null);
  const [activeVPan, setActiveVPan] = useState(0);
  const userWallet = useSelector(getUserWallets);
  const [selectedCardIndex, setSelectedCardIndex] = useState<any>(index);
  const {
    setCurrentCard,
    currentCard,
    getCardDetails,
    canViewCardDetails,
    setSecurityInfo,
    securityInfo,
    setVpan,
    vpan,
    setOnRefresh,
    setCardsDetails,
    setIssuanceType,
    cardsDetails,
  } = useCardsContext();

  const cardType =
    cardsDetails?.userData === '4' ? CARD_TYPE.DIGITAL : CARD_TYPE.PHYSICAL;

  const [productCode, setProductCode] = useState('');
  const [cardDesign, setCardDesign] = useState<string | undefined>();
  const consumerId = useSelector(getUserConsumerId);
  const [cardList, setCardList] = useState<any[]>([]);
  const [isLoadingCards, setIsLoadingCards] = useState(false);
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const carouselRef = useRef<any>(null);

  // Card configs are keyed by productCode + cardDesign, falling back to the
  // productCode when the design has no dedicated config object.
  const getCardConfig = useCallback(
    (code?: string, design?: string) =>
      CardUtils.Functions.GetCardConfig(code, design),
    []
  );

  const onCardChange = useCallback(
    (i: number) => {
      const vPan = cardList?.[i]?.vPan;
      const productCode = cardList?.[i]?.cardProduct?.productCode;
      const cardDetails = cardList?.[i]?.cardDetails;

      // Batch state updates to prevent multiple re-renders
      setActiveVPan(vPan);
      setSelectedCardIndex(i);
      setCurrentCard(getCardConfig(productCode, cardDetails?.cardDesign));
      setSecurityInfo(null); // Clear security info when changing cards

      // Set card details in context so components like LockUnlockCard and AppleWalletModule can access them
      if (cardDetails) {
        setCardsDetails(cardDetails);
      }

      // Fetch full card details including Samsung Pay status
      if (vPan && getCardDetails) {
        getCardDetails(vPan);
      }
    },
    [
      cardList,
      selectedCardIndex,
      setCurrentCard,
      getCardConfig,
      setSecurityInfo,
      setCardsDetails,
      getCardDetails,
    ]
  );

  useEffect(() => {
    if (
      cardList.length &&
      cardList[selectedCardIndex]?.cardProduct?.productCode
    ) {
      const selectedCard = cardList[selectedCardIndex];
      const selectedProductCode = selectedCard.cardProduct.productCode;
      const selectedCardDesign = selectedCard?.cardDetails?.cardDesign;

      setProductCode(selectedProductCode);
      setCardDesign(selectedCardDesign);
      setVpan(selectedCard?.vPan);
      setCurrentCard(getCardConfig(selectedProductCode, selectedCardDesign));
    }
  }, [selectedCardIndex, cardList]);

  const benefits = useMemo(() => {
    const config = getCardConfig(productCode, cardDesign);
    if (!config.benefits?.length) {
      return [];
    }
    return config.benefits.map((item) => {
      return {
        id: item.title,
        title: { key: item.title },
        subtitle: { key: item.description },
        avatar: {
          iconName: item.icon,
          size: AVATAR_SIZES.SMALL,
          backgroundColor: AppStylesV2.button_tertiary,
        },
      };
    });
  }, [getCardConfig, productCode, cardDesign, AppStylesV2]);

  const getCardsList = useCallback(async () => {
    setIsLoadingCards(true);
    try {
      const response: ResponseBody =
        await API.API_Calls.CardsV2.getCardsListInquiry({
          consumerId,
        });
      if (response.withError) {
        navigation.navigate(PrivateRoutes.MAIN_TABS.DASHBOARD_HOME as never);
        throw response;
      }
      VPanListToken.current = response.body.cardsListToken; //todo; check if can be removed
      API.setHeaderData({ cardsToken: VPanListToken.current || undefined });
      if (!response.body?.cardDetailsList?.length) {
        setCardList([]);
        // No cards left - redirect to homepage dashboard
        navigation.navigate(PrivateRoutes.MAIN_TABS.DASHBOARD_HOME as never);
        return;
      }
      const cardSorted = response.body.cardDetailsList
        .map((elm) => {
          return {
            ...elm,
            vPan: elm.cardDetails?.responseCardIdentifier?.vPan,
            cardStatus: elm.cardDetails?.cardStatus,
            PinStatus: elm.cardDetails?.PinStatus,
            expiryDate: elm.cardDetails?.expiryDate,
          };
        })
        .filter((card) => card.vPan) // Filter out cards without vPan
        .sort(
          (firstItem, secondItem) =>
            parseInt(firstItem.vPan) - parseInt(secondItem.vPan)
        );
      setCardList(cardSorted);
      if (cardSorted.length > 0) {
        // If vPan is provided, find the index of the card with that vPan
        let targetIndex = selectedCardIndex;
        if (targetVPan) {
          const foundIndex = cardSorted.findIndex(
            (card) => card.vPan === targetVPan
          );
          if (foundIndex !== -1) {
            targetIndex = foundIndex;
            setSelectedCardIndex(foundIndex);
          }
        }

        // Use the current selectedCardIndex, or default to 0 if out of bounds
        targetIndex = Math.min(targetIndex, cardSorted.length - 1);
        setSelectedCardIndex(targetIndex);
        setActiveVPan(parseInt(cardSorted[targetIndex].vPan));

        // Set the initial card details in context
        const initialCardDetails = cardSorted[targetIndex]?.cardDetails;
        if (initialCardDetails) {
          setCardsDetails(initialCardDetails);
        }

        // Fetch full card details including Samsung Pay status
        const initialVPan = cardSorted[targetIndex]?.vPan;
        if (initialVPan && getCardDetails) {
          getCardDetails(initialVPan);
        }
      }
    } catch (e) {
      const error = e as any;
      if (error.errorCode === API.CONSTANTS.ERRORS.NO_CARDS) {
        setCardList([]);
      } else {
        dispatch(SetToast(t('cards.messages.42'), 'danger'));
        setCardList([]);
      }
    } finally {
      setIsLoadingCards(false);
    }
  }, [
    consumerId,
    dispatch,
    t,
    selectedCardIndex,
    setCardsDetails,
    getCardDetails,
    targetVPan,
  ]);

  const onRefresh = useCallback(async () => {
    setCardList([]);
    // Don't reset selectedCardIndex - preserve the current index
    await getCardsList();
    DeviceEventEmitter.emit(Util.Constants.EVENTS_LIST.UPDATE_CARDS_SECTION);
  }, [getCardsList]);

  // Initial load and set onRefresh to context
  useEffect(() => {
    getCardsList();
  }, [getCardsList]);

  useEffect(() => {
    setOnRefresh(onRefresh);
  }, [onRefresh, setOnRefresh]);

  const onViewBenefits = () => {
    navigation.navigate(PrivateRoutes.CARDS.ISSUANCE.CONVERT_TO_PHYSICAL, {
      isViewBenefits: true,
    });
  };

  const currentCardStatus = useMemo(
    () => cardList[selectedCardIndex]?.cardStatus,
    [cardList, selectedCardIndex]
  );

  const shouldShowActivateButton = useMemo(
    () =>
      currentCardStatus === cardConstants.CARD_STATUS.PENDING_ACTIVATION ||
      currentCardStatus === cardConstants.CARD_STATUS.PENDING_ISSUANCE,
    [currentCardStatus, cardConstants]
  );

  const shouldShowSetPinButton = useMemo(() => {
    // Don't show Set PIN button if activation is pending (higher priority)
    if (
      currentCardStatus === cardConstants.CARD_STATUS.PENDING_ACTIVATION ||
      currentCardStatus === cardConstants.CARD_STATUS.PENDING_ISSUANCE
    ) {
      return false;
    }

    // Show Set PIN button when PinStatus is '40' or card status is PIN_TRIES_EXCEEDED
    return (
      cardList[selectedCardIndex]?.PinStatus === '40' ||
      currentCardStatus === cardConstants.CARD_STATUS.PIN_TRIES_EXCEEDED
    );
  }, [currentCardStatus, cardList, selectedCardIndex, cardConstants]);

  const handleActivate = useCallback(() => {
    if (currentCard?.code === CARD_CODE.BRACELET) {
      setIssuanceType('NFC_ACTIVATION');
      navigation.navigate(PrivateRoutes.CARDS.BRACELET.NFC);
    } else {
      navigation.navigate(PrivateRoutes.CARDS.SETTINGS.ACTIVATE.OTP);
    }
  }, [currentCard?.code, setIssuanceType, navigation]);

  const handleSetPin = useCallback(() => {
    navigation.navigate(PrivateRoutes.CARDS.SETTINGS.CHANGE_PIN.NEW_PIN);
  }, [navigation]);

  const isSettingsEnabled = useMemo(() => {
    const disabledStatuses = [
      cardConstants.CARD_STATUS.NOT_YET_ISSUED, // '02' - Not handled in old impl, defaults to disabled
      cardConstants.CARD_STATUS.CARD_EXPIRED, // '03' - Only allows: viewCardNumber, cardLimits, cardBenefits, cardRenewal
      cardConstants.CARD_STATUS.STOLEN, // '05' - Only allows: viewCardNumber, cardLimits, cardBenefits, enableAtmEcom, cardReplacement
      cardConstants.CARD_STATUS.CUSTOMER_CLOSE, // '06' - Only allows: cardReplacement
      cardConstants.CARD_STATUS.BANK_CANCELLED, // '07' - No features allowed
      cardConstants.CARD_STATUS.PENDING_ISSUANCE, // '20' - Only allows: cardLimits, cardBenefits
      cardConstants.CARD_STATUS.CARD_EXTRACTED, // '21' - Not handled in old impl, defaults to disabled
      cardConstants.CARD_STATUS.EXTRACTION_FAILED, // '22' - No features allowed
      cardConstants.CARD_STATUS.FAILED_PRINTING_BULK, // '23' - Not handled in old impl, defaults to disabled
      cardConstants.CARD_STATUS.FAILED_PRINTING_INST, // '24' - Not handled in old impl, defaults to disabled
      cardConstants.CARD_STATUS.PENDING_ACTIVATION, // '30' - Only allows: cardBenefits
      cardConstants.CARD_STATUS.PREMIUM_DEACTIVATED, // '54' - Only allows: cardBenefits
      cardConstants.CARD_STATUS.TEMPORARY_BLOCK, // '51' - Only allows: lockCard, cancelCard, cardBenefits, cardLimits, changePin, PHYSICAL_CARD
    ];

    return !disabledStatuses.includes(currentCardStatus);
  }, [currentCardStatus, cardConstants]);

  return {
    cardType,
    cardList,
    cardsDetails,
    getCardsList,
    onCardChange,
    onRefresh,
    benefits,
    getCardConfig,
    userWallet,
    setSelectedCardIndex,
    selectedCardIndex,
    vpan,
    canViewCardDetails,
    currentCard,
    setCurrentCard,
    securityInfo,
    onViewBenefits,
    AppStylesV2,
    navigation,
    carouselRef,
    isLoadingCards,
    currentCardStatus,
    shouldShowActivateButton,
    shouldShowSetPinButton,
    handleActivate,
    handleSetPin,
    isSettingsEnabled,
  };
};

export default useCardsDashboardController;
