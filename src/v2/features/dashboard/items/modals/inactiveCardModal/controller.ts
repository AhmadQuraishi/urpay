import { useCallback, useRef, useState } from 'react';
import type { IModalController } from 'src/features/dashboard/interface/modal.interface';
import { Util } from 'urpay/utils';
import { useNavigation } from '@react-navigation/core';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import { useSelector } from 'react-redux';
import { getUserConsumerId } from 'urpay/redux/redux.selectors';
import API from 'urpay/api';
import { ResponseBody } from '../../sections/urpaySection/types';
import AppContext from 'urpay/utils/AppContext';
import { CardUtils } from 'src/v2/features/cards/util';
import { CARD_CODE } from 'src/v2/features/cards/util/constants.ts';

// TODO: Rename inactiveCardModal and related identifiers/references to IssuePlatinumCardModal; this modal prompts Platinum card issuance, not inactive card handling.
interface IInactiveCardModal extends IModalController {
  isOpen: boolean;
  navigateToIssuance: () => void;
  onDismiss: () => void;
}

const useController = (): IInactiveCardModal => {
  const [isOpen, setIsOpen] = useState(false);
  const canShowRef = useRef(false);
  const consumerId = useSelector(getUserConsumerId);

  const navigation = useNavigation<any>();

  const loadData = useCallback(async () => {
    try {
      const hasShown = await AppContext.get(
        Util.Constants.ASYNC_STORAGE_KEYS.HIDE_IN_ACTIVE_CARD,
        true
      );
      if (hasShown) {
        canShowRef.current = false;
        return;
      }
      const cardResponse = (await API.API_Calls.CardsV2.getCardsListInquiry({
        consumerId,
      })) as ResponseBody;

      const hasPlatinumCard = cardResponse?.body?.cardDetailsList?.some(
        (card) => card.cardProduct?.productCode === CARD_CODE.PLATINUM
      );

      canShowRef.current = !hasPlatinumCard;
    } catch {
      canShowRef.current = true;
    }
  }, [consumerId]);

  const canShow = useCallback(() => {
    const pageKey = CardUtils.Functions.GetCardConfig(
      CARD_CODE.PLATINUM
    ).pageKey;
    const isPlatinumEntitled = Util.Functions.IsItemEntitled(pageKey).entitled;
    return canShowRef.current && isPlatinumEntitled;
  }, []);

  const show = useCallback(async () => {
    setIsOpen(true);
    AppContext.put(
      Util.Constants.ASYNC_STORAGE_KEYS.HIDE_IN_ACTIVE_CARD,
      true,
      true
    );
    canShowRef.current = true;
  }, []);

  const onDismiss = useCallback(() => {
    setIsOpen(false);
  }, []);

  const navigateToIssuance = useCallback(() => {
    setIsOpen(false);
    navigation.navigate(PrivateRoutes.CARDS.CARDS_DASHBOARD, {
      screen: PrivateRoutes.CARDS.ISSUANCE.OPTIONS,
      params: {
        onRefresh: true,
        setIssueNewCard: false,
      },
    });
  }, [navigation]);

  return {
    loadData,
    canShow,
    show,
    isOpen,
    navigateToIssuance,
    onDismiss,
  };
};

export default useController;
