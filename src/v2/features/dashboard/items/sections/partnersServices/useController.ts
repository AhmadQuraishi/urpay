import {useCallback, useEffect, useMemo, useState} from 'react';
import {
  ISectionController,
  ISectionProps,
} from '../../../interface/section.interface';
import _ from 'lodash';
import {loadingTimeOut} from 'src/v2/features/dashboard/utils/util';
import {getScreenWidth} from 'urpay/utils/dimensionsUtil';
import useServicesList from 'src/v2/hooks/services/useServiceList';
import {SERVICES_TYPE} from 'src/v2/hooks/services/servicesListConfig';
import {VIEW_STATUS} from '../../../constants';
import {VIEW_STATUS_TYPE} from '../../../components/templates/dashboardSection';
import {IPartnersServiceGroup} from './types';

interface IOfferSectionController extends Partial<
  ISectionController<IPartnersServiceGroup[]>
> {
  itemWidth: number;
  cardWidth: number;
  itemHeight: number;
  groupedServices: IPartnersServiceGroup[];
}

const useController = (props: ISectionProps): IOfferSectionController => {
  const [status, setStatus] = useState<VIEW_STATUS_TYPE>(VIEW_STATUS.NONE);
  const {servicesListV2} = useServicesList({});

  const ITEM_WIDTH = getScreenWidth() - 48;
  const CARD_WIDTH = (ITEM_WIDTH - 48) / 3;
  const CARD_ASPECT_RATIO = 0.8;
  const ITEM_HEIGHT = CARD_WIDTH * CARD_ASPECT_RATIO;

  const groupedServices = useMemo<IPartnersServiceGroup[]>(() => {
    // filter enabled services
    const enabledServices = _.filter(servicesListV2, {
      enabled: true,
      type: SERVICES_TYPE.PARTNER,
    });
    const groups: IPartnersServiceGroup[] = [];

    for (let i = 0; i < enabledServices.length; i += 3) {
      const slice = enabledServices.slice(i, i + 3);
      const padded = [
        ...slice,
        ...Array(3 - slice.length).fill({key: `empty-${i}`}),
      ];
      groups.push({items: padded});
    }

    return groups;
  }, [servicesListV2]);

  const fetchData = useCallback(async () => {
    setStatus(VIEW_STATUS.LOADING);
    await loadingTimeOut();
    setStatus(
      groupedServices.length === 0 ? VIEW_STATUS.EMPTY : VIEW_STATUS.SUCCESS
    );
  }, [groupedServices.length]);

  useEffect(() => {
    fetchData().then();
  }, [fetchData]);

  useEffect(() => {
    if (props.isRefresh) {
      fetchData().then();
    }
  }, [props.isRefresh, fetchData]);

  const viewAll = useCallback(() => {}, []);

  const onRetry = useCallback(async () => {
    await fetchData();
  }, [fetchData]);

  return {
    status,
    viewAll,
    onRetry,
    groupedServices,
    itemWidth: ITEM_WIDTH,
    itemHeight: ITEM_HEIGHT,
    cardWidth: CARD_WIDTH,
  };
};

export default useController;
