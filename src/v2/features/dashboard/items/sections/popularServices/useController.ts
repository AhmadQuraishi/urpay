import {useCallback, useEffect, useMemo, useState} from 'react';
import {
  ISectionController,
  ISectionProps,
} from '../../../interface/section.interface';
import _ from 'lodash';
import {Util} from 'urpay/utils/index';
import {getScaleSize, getScreenWidth} from 'urpay/utils/dimensionsUtil';
import useServicesList from 'src/v2/hooks/services/useServiceList';
import {SERVICES_TYPE} from 'src/v2/hooks/services/servicesListConfig';
import {VIEW_STATUS} from '../../../constants';
import {VIEW_STATUS_TYPE} from '../../../components/templates/dashboardSection';
import {IPopularServiceGroup} from './types';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {useNavigation} from '@react-navigation/core';
import {loadingTimeOut} from '../../../utils/util';

interface IOfferSectionController extends Partial<
  ISectionController<IPopularServiceGroup[]>
> {
  itemWidth: number;
  cardWidth: number;
  itemHeight: number;
  groupedServices: IPopularServiceGroup[];
  onIconPress: () => void;
}

const useController = (props: ISectionProps): IOfferSectionController => {
  const [status, setStatus] = useState<VIEW_STATUS_TYPE>(VIEW_STATUS.NONE);
  const navigation = useNavigation<any>();

  const {servicesListV2} = useServicesList({});

  const ITEM_WIDTH = useMemo(() => getScreenWidth() - 48, []);
  const CARD_WIDTH = useMemo(() => (ITEM_WIDTH - 48) / 3, [ITEM_WIDTH]);

  const CARD_ASPECT_RATIO = 0.9;
  const ITEM_HEIGHT = CARD_WIDTH * CARD_ASPECT_RATIO;

  const isPartnerEntitled = useMemo(
    () =>
      !!Util.Functions.IsItemEntitled(
        Util.Constants.ITEM_ENTITLEMENTS.PARTNER_OFFERS
      )?.entitled,
    []
  );

  const groupedServices = useMemo<IPopularServiceGroup[]>(() => {
    // filter enabled popular services, plus partner services when entitled
    const enabledServices = _.filter(
      servicesListV2,
      (service) =>
        service.enabled &&
        (service.type === SERVICES_TYPE.POPULAR ||
          (service.type === SERVICES_TYPE.PARTNER && isPartnerEntitled))
    );

    const groups: IPopularServiceGroup[] = [];

    for (let i = 0; i < enabledServices.length; i += 3) {
      const slice = enabledServices.slice(i, i + 3);
      const padded = [
        ...slice,
        ...Array(3 - slice.length).fill({key: `empty-${i}`}),
      ];
      groups.push({items: padded});
    }

    return groups;
  }, [servicesListV2, isPartnerEntitled]);

  const fetchData = useCallback(async () => {
    setStatus(VIEW_STATUS.LOADING);
    await loadingTimeOut();
    setStatus(
      groupedServices?.length === 0 ? VIEW_STATUS.EMPTY : VIEW_STATUS.SUCCESS
    );
  }, [servicesListV2]);

  const viewAll = useCallback(() => {}, []);

  const onRetry = useCallback(async () => {
    await fetchData();
  }, []);

  const onIconPress = useCallback(() => {
    navigation.navigate(PrivateRoutes.DASHBOARD.CUSTOMIZE_SERVICES);
  }, []);

  useEffect(() => {
    fetchData().then;
  }, []);

  useEffect(() => {
    if (props.isRefresh) {
      onRetry();
    }
  }, [props.isRefresh]);

  return {
    status,
    viewAll,
    onRetry,
    onIconPress,
    groupedServices,
    itemWidth: ITEM_WIDTH,
    cardWidth: CARD_WIDTH,
    itemHeight: ITEM_HEIGHT,
  };
};

export default useController;
