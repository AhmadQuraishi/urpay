import { useCallback, useEffect, useState } from 'react';
import {
  ISectionController,
  ISectionProps,
} from '../../../interface/section.interface';
import API from 'urpay/api';
import { useNavigation } from '@react-navigation/core';
import _ from 'lodash';
import { DASHBOARD_MODAL_NAME, VIEW_STATUS } from '../../../constants';
import { VIEW_STATUS_TYPE } from '../../../components/templates/dashboardSection';
import { DeviceEventEmitter } from 'react-native';
import { Util } from 'urpay/utils/index';
import { useDispatch, useSelector } from 'react-redux';
import {
  getUserConsumerId,
  getUserConsumerStatus,
  getUserDetails,
  getUserIsIdAboutToExpire,
  getUserIsIdExpired,
  getUserIsKYCValid,
  getUserNumberOfDaysBeforeIdExpiry,
  getUserWallets,
} from 'urpay/redux/redux.selectors';
import { UrpayCard, ResponseBody } from './types';
import { getScreenWidth } from 'urpay/utils/dimensionsUtil';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import { showModal } from 'src/features/dashboard/utils/util';

interface IUrpaySectionController extends ISectionController<UrpayCard> {
  cardHeight: number;
  cardWidth: number;
  addNewCard: () => void;
}

const useController = (props: ISectionProps): IUrpaySectionController => {
  const [status, setStatus] = useState<VIEW_STATUS_TYPE>(VIEW_STATUS.NONE);
  const [data, setData] = useState<UrpayCard[]>([]);

  const consumerId = useSelector(getUserConsumerId);
  const userWallets = useSelector(getUserWallets);
  const consumerStatus = useSelector(getUserConsumerStatus);
  const isKYCValid = useSelector(getUserIsKYCValid);
  const userDetails = useSelector(getUserDetails);
  const isIdAboutToExpire = useSelector(getUserIsIdAboutToExpire);
  const numberOfDaysBeforeIdExpiry = useSelector(
    getUserNumberOfDaysBeforeIdExpiry
  );
  const isIdExpired =
    useSelector(getUserIsIdExpired) ||
    (isIdAboutToExpire && numberOfDaysBeforeIdExpiry === 0);

  const CARD_ASPECT_RATIO = 340 / 207; // ≈ 1.651

  const CARD_WIDTH = getScreenWidth() - (44 + 19.2);
  const CARD_HEIGHT = CARD_WIDTH / CARD_ASPECT_RATIO;

  const navigation = useNavigation<any>();

  const fetchData = useCallback(async () => {
    setStatus(VIEW_STATUS.LOADING);

    try {
      const response = await API.API_Calls.CardsV2.getCardsListInquiry({
        consumerId,
      });

      const cardResponse = response as ResponseBody;
      // const cardDetailsList = cardResponse?.body?.cardDetailsList ?? [];

      const cardDetailsList = cardResponse.body.cardDetailsList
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
        .sort((firstItem, secondItem) =>  parseInt(secondItem.vPan) - parseInt(firstItem.vPan));


      setData(cardDetailsList);
      setStatus(
        cardDetailsList.length > 0 ? VIEW_STATUS.SUCCESS : VIEW_STATUS.EMPTY
      );
    } catch (error) {
      setStatus(VIEW_STATUS.ERROR);
    }
  }, [consumerId]);

  const onItemPress = useCallback(
    (item, index) => {
      const userTier = userWallets?.[0]?.tier;
      const isTierA = userTier === Util.Constants.TIERS_LIST.A;
      const isConsumerInactive =
        consumerStatus !== Util.Constants.USER_STATUS.ACTIVE;
      const isVisitorWithExpiredId =
        userTier === Util.Constants.TIERS_LIST.VISITOR && isIdExpired;

      if (isTierA) {
        navigation.navigate(PrivateRoutes.DASHBOARD.MultiStepVerifications);
      } else if (isConsumerInactive) {
        navigation.navigate(PrivateRoutes.DASHBOARD.MultiStepVerifications);
      } else if (isVisitorWithExpiredId) {
        showModal(DASHBOARD_MODAL_NAME.VISITOR_ID_EXPIRED);
        return;
      } else if (!isKYCValid) {
        if (userDetails?.kycDate) {
          showModal(DASHBOARD_MODAL_NAME.KYC);
        } else {
          navigation.navigate(PrivateRoutes.DASHBOARD.MultiStepVerifications);
        }
      } else {
        const updatedIndex = index + 1;
        navigation.navigate(PrivateRoutes.CARDS.CARDS_DASHBOARD, {
          screen: PrivateRoutes.CARDS.CARDS_DASHBOARD,
          params: {
            index: data.length - updatedIndex,
          },
        });
      }
    },
    [
      data,
      userWallets,
      consumerStatus,
      isIdExpired,
      navigation,
      isKYCValid,
      userDetails,
    ]
  );

  const viewAll = () => {
    navigation.navigate(PrivateRoutes.CARDS.CARDS_DASHBOARD);
  };

  const addNewCard = () => {
    navigation.navigate(PrivateRoutes.CARDS.CARDS_DASHBOARD, {
      screen: PrivateRoutes.CARDS.ISSUANCE.OPTIONS,
      params: {
        onRefresh: true,
        setIssueNewCard: false,
      },
    });
  };

  const reset = () => { };

  const onRetry = useCallback(async () => {
    reset();
    setTimeout(() => {
      fetchData().then();
    }, 750);
  }, []);

  useEffect(() => {
    const subscription = DeviceEventEmitter.addListener(
      Util.Constants.EVENTS_LIST.UPDATE_CARDS_SECTION,
      () => {
        setData([]);
        fetchData();
      }
    );
    return () => subscription.remove?.();
  }, []);

  useEffect(() => {
    fetchData().then();
  }, []);

  useEffect(() => {
    if (props.isRefresh === true) {
      onRetry();
    }
  }, [props.isRefresh]);

  return {
    status,
    data,
    fetchData,
    viewAll,
    onRetry,
    onItemPress,
    cardHeight: CARD_HEIGHT,
    cardWidth: CARD_WIDTH,
    addNewCard,
  };
};

export default useController;
