import { useCallback, useEffect, useState } from 'react';
import {
  ISectionController,
  ISectionProps,
} from '../../../interface/section.interface';
import { useNavigation } from '@react-navigation/core';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import _ from 'lodash';
import { Offer } from './types';
import { loadingTimeOut } from 'src/v2/features/dashboard/utils/util';
import { VIEW_STATUS } from '../../../constants';
import { VIEW_STATUS_TYPE } from '../../../components/templates/dashboardSection';
import { getFirebaseOffersList } from 'src/v2/features/offers/api/offer.ts';

interface IOfferSectionController extends ISectionController<Offer> {
  numberOfOffers: number;
}

const useController = (props: ISectionProps): IOfferSectionController => {
  const [status, setStatus] = useState<VIEW_STATUS_TYPE>(VIEW_STATUS.NONE);
  const [data, setData] = useState<Offer[]>([]);
  const [resData, setResData] = useState<Offer[]>([]);
  const navigation = useNavigation<any>();

  useEffect(() => {
    fetchData().then();
  }, []);

  useEffect(() => {
    if (props.isRefresh) {
      onRetry();
    }
  }, [props.isRefresh]);

  const processData = useCallback((res: Offer[]) => {
    if (!res || res.length === 0) {
      setStatus(VIEW_STATUS.EMPTY);
      return;
    }
    let urpayList: Offer[] = [];
    for (let x = 0; x < 4; x++) {
      const item = res[x];

      if (item?.offerCategory !== 'urpay') {
        urpayList.push(item);
      }
    }
    setResData(res);
    setData(urpayList);
    setStatus(VIEW_STATUS.SUCCESS);
  }, []);

  const fetchData = useCallback(async () => {
    setStatus(VIEW_STATUS.LOADING);
    await loadingTimeOut();

    getFirebaseOffersList(undefined)
      .then((res: Offer[]) => {
        console.log({ res });
        processData(res);
      })
      .catch(() => {
        setStatus(VIEW_STATUS.ERROR);
      });
  }, []);

  const onItemPress = useCallback(
    (item?: Offer) => {
      if (item === undefined) {
        navigation.navigate(PrivateRoutes.OFFERS.OFFERS, {
          screen: PrivateRoutes.OFFERS.OFFERS_LISTING,
          params: {
            type: 'partneroffers',
            offersList: data,
          },
        });
        return;
      }
      let detailsData = _.find(data, {
        id: item?.id,
      });

      navigation.navigate(PrivateRoutes.OFFERS.OFFERS, {
        screen: PrivateRoutes.OFFERS.OFFER_DETAILS,
        params: {
          offer: detailsData,
        },
      });
    },
    [data]
  );

  const viewAll = useCallback(() => {
    navigation.navigate(PrivateRoutes.OFFERS.OFFERS, {
      screen: PrivateRoutes.OFFERS.OFFERS_LISTING,
      params: {
        type: 'partneroffers',
        offersList: resData,
      },
    });
  }, [navigation, resData]);

  const onRetry = useCallback(async () => {
    await fetchData();
  }, []);

  return {
    status,
    data,
    fetchData,
    viewAll,
    onRetry,
    onItemPress,
    numberOfOffers: resData.length,
  };
};

export default useController;
