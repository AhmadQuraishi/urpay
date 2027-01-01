import {useCallback, useEffect, useMemo, useState} from 'react';
import {
  ISectionController,
  ISectionProps,
} from '../../../interface/section.interface';
import {getScreenWidth} from 'urpay/utils/dimensionsUtil';
import {VIEW_STATUS} from '../../../constants';
import {VIEW_STATUS_TYPE} from '../../../components/templates/dashboardSection';
import API from 'urpay/api';
import {IFamilyMember} from './types';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {useNavigation} from '@react-navigation/core';

interface IOfferSectionController extends ISectionController<IFamilyMember> {
  itemWidth: number;
  cardWidth: number;
  onIconPress: () => void;
}

const useController = (props: ISectionProps): IOfferSectionController => {
  const [status, setStatus] = useState<VIEW_STATUS_TYPE>(VIEW_STATUS.NONE);
  const [data, setData] = useState<IFamilyMember[]>([]);
  const navigation = useNavigation<any>();

  const ITEM_WIDTH = getScreenWidth() - 48;
  const CARD_WIDTH = (ITEM_WIDTH - 48) / 3;

  useEffect(() => {
    fetchData().then();
  }, []);

  useEffect(() => {
    if (props.isRefresh) {
      onRetry();
    }
  }, [props.isRefresh]);

  const fetchData = useCallback(async () => {
    try {
      setStatus(VIEW_STATUS.LOADING);
      const response = await API.API_Calls.Family.familyProfileDetailsInquiry(
        {}
      );

      const familyMembers: IFamilyMember[] = response.familyMembers;
      setData(familyMembers);
      setStatus(
        familyMembers === null || familyMembers.length === 0
          ? VIEW_STATUS.EMPTY
          : VIEW_STATUS.SUCCESS
      );
    } catch (e) {
      setStatus(VIEW_STATUS.ERROR);
    }
  }, []);

  const onItemPress = (item?: IFamilyMember | undefined, index?: number) => {
      navigation.navigate(PrivateRoutes.FAMILY_ROUTES.FAMILY, {
      screen: PrivateRoutes.FAMILY_ROUTES.MEMBER_DETAILS,
      params: {
        payload: item,
      }
    });
  };

  const viewAll = useCallback(() => {
    navigation.navigate(PrivateRoutes.FAMILY_ROUTES.FAMILY, {
      screen: PrivateRoutes.FAMILY_ROUTES.FAMILY_MEMBERS_DASHBOARD,
    });
  }, []);

  const onRetry = useCallback(async () => {
    await fetchData();
  }, []);

  const onIconPress = useCallback(() => {
    navigation.navigate(PrivateRoutes.FAMILY_ROUTES.FAMILY, {
      screen: PrivateRoutes.FAMILY_ROUTES.MEMBER_ID,
    });
  }, []);

  return {
    status,
    data,
    fetchData,
    viewAll,
    onRetry,
    onItemPress,
    onIconPress,
    itemWidth: ITEM_WIDTH,
    cardWidth: CARD_WIDTH,
  };
};

export default useController;
