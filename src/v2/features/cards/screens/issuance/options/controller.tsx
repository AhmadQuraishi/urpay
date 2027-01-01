import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { SetIsTabsShowing, SetToast } from 'urpay/redux/redux.actions';
import { Util } from 'src/util';
import { useDispatch, useSelector } from 'react-redux';
import API from 'src/api';
import { useNavigation } from '@react-navigation/core';
import { useRoute } from '@react-navigation/native';
import { PrivateRoutes as PRV_Routes } from 'src/v2/routes/RoutesList';
import { t } from 'i18next';
import { useCardsContext } from '../../../context';
import { CARD_CODE } from 'src/v2/features/cards/util/constants';
import { CardUtils } from 'src/v2/features/cards/util';
import { IChoiceChipProps } from 'src/v2/components/organisms/choiceBar';
import {
  CARD_HEIGHT_RATIO,
  CARD_TYPE_LABELS,
  CARD_WIDTH_RATIO,
  TAB_BAR_HEIGHT,
} from './constants';
import {
  EMPTY_CARDS,
  IssuanceCard,
  groupCardsByType,
  isCardEligible,
  isLimitExceeded,
  orderCardTypes,
} from './utils';

const useController = () => {
  const { setCurrentCard, currentCard, setSelectedCardType } =
    useCardsContext();
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const eligibilityRef = useRef<any[]>([]);
  const isMountedRef = useRef(true);
  const navigation = useNavigation();

  const [cardsByType, setCardsByType] = useState<Map<string, IssuanceCard[]>>(
    new Map()
  );
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [selectedType, setSelectedType] = useState<string | null>(null);

  const  route = useRoute<any>();
  const {type} = route?.params || {}

  const chipsList: IChoiceChipProps<string>[] = useMemo(
    () =>
      orderCardTypes([...cardsByType.keys()]).map((type) => ({
        label: { key: CARD_TYPE_LABELS[type] || type },
        payload: type,
      })),
    [cardsByType]
  );

  const { ITEM_WIDTH, ITEM_HEIGHT, SIDE_SPACING } = useMemo(() => {
    const { width, height } = Util.Functions.GetDeviceDimensions();
    const tabBarHeight = chipsList.length > 1 ? TAB_BAR_HEIGHT : 0;
    const itemWidth = width * CARD_WIDTH_RATIO;

    return {
      ITEM_WIDTH: itemWidth,
      ITEM_HEIGHT: height * CARD_HEIGHT_RATIO - tabBarHeight,
      // Equal padding on both ends keeps the focused card centred — including
      // the first and the last one — and leaves the same peek on either side.
      SIDE_SPACING: (width - itemWidth) / 2,
    };
  }, [chipsList.length]);

  const selectedTypeIndex = useMemo(
    () =>
      Math.max(
        chipsList.findIndex((chip) => chip.payload === selectedType),
        0
      ),
    [chipsList, selectedType]
  );

  const filteredCards = selectedType
    ? cardsByType.get(selectedType) ?? EMPTY_CARDS
    : EMPTY_CARDS;

  const onSelectType = useCallback(
    (type: string) => {
      setSelectedType(type);
      setImmediate(() => {
        setSelectedIndex(0);
        const firstOfType = cardsByType.get(type)?.[0];
        if (firstOfType) {
          setImmediate(() => {
            setCurrentCard(firstOfType);
          });
        }
      });
    },
    [cardsByType, setCurrentCard]
  );

  // Card fetching — eligibility first, then the card configs it applies to.
  const getCardEligibilityCall = useCallback(async () => {
    try {
      setLoading(true);
      const response = await API.API_Calls.CardsV2.getCardEligibility();
      if (response.withError) {
        throw response;
      }
      eligibilityRef.current = response.body?.cards || [];
    } catch (e: any) {
      if (isMountedRef.current) {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      }
    } finally {
      if (isMountedRef.current) {
        setLoading(false);
      }
    }
  }, [dispatch]);

  const fetchCards = useCallback(async () => {
    await getCardEligibilityCall();
    if (!isMountedRef.current) {
      return;
    }

    const cardsList = CardUtils.Functions.GetCardsConfig();
    const eligibility = eligibilityRef.current;

    const availableCards: IssuanceCard[] = Object.keys(cardsList)
      .filter((card) => cardsList[card].enabled)
      .map((card) => ({
        ...cardsList[card],
        id: card,
        isEligible: isCardEligible(eligibility, cardsList[card]?.code),
        isLimitExceeded: isLimitExceeded(eligibility, cardsList[card]?.code),
      }));

    const grouped = groupCardsByType(availableCards);
    const tabTypes = orderCardTypes([...grouped.keys()]);
    const defaultType = tabTypes.includes(type) ? type : tabTypes[0];

    setSelectedType(defaultType ?? null);
    setCurrentCard(
      (defaultType && grouped.get(defaultType)?.[0]) || availableCards[0]
    );
    setCardsByType(grouped);
  }, [getCardEligibilityCall, setCurrentCard, type]);

  useEffect(() => {
    isMountedRef.current = true;
    fetchCards();
    dispatch(SetIsTabsShowing(false));
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  const onSnapToItem = useCallback(
    (index: number) => {
      setSelectedIndex(index);
      setCurrentCard(filteredCards[index]);
    },
    [filteredCards, setCurrentCard]
  );

  // Navigation actions
  const onRequestCard = useCallback(() => {
    if (currentCard?.isEligible) {
      const supportedTypes = currentCard?.supportedCardTypes;
      if (!supportedTypes || supportedTypes?.length > 1) {
        navigation.navigate(
          PRV_Routes.CARDS.ISSUANCE.CONVERT_TO_PHYSICAL as never
        );
      } else if (supportedTypes[0] === 'DIGITAL') {
        setSelectedCardType('DIGITAL');
        navigation.navigate(PRV_Routes.CARDS.ISSUANCE.CONFIRMATION as never);
      } else if (supportedTypes[0] === 'PHYSICAL') {
        setSelectedCardType('PHYSICAL');
        navigation.navigate(PRV_Routes.CARDS.ISSUANCE.ADDRESS as never);
      }
    } else {
      const message =
        currentCard?.code === CARD_CODE.BRACELET
          ? 'Cards.linkedBrace.ErrorMsg1'
          : 'card.DigCard.ErrorMessage';
      dispatch(SetToast(t(message), 'danger'));
    }
  }, [currentCard, navigation, dispatch, setSelectedCardType]);

  const onViewBenefits = useCallback(() => {
    (navigation as any).navigate(
      PRV_Routes.CARDS.ISSUANCE.CONVERT_TO_PHYSICAL,
      { isViewBenefits: true }
    );
  }, [navigation]);

  return {
    data: filteredCards,
    loading,
    currentCard,
    ITEM_WIDTH,
    ITEM_HEIGHT,
    SIDE_SPACING,
    selectedIndex,
    onSnapToItem,
    onRequestCard,
    onViewBenefits,
    chipsList,
    selectedType,
    selectedTypeIndex,
    onSelectType,
  };
};

export default useController;
