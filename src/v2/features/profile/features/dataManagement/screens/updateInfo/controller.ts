import { useCallback, useMemo } from 'react';
import { useNavigation } from '@react-navigation/core';
import { useSelector } from 'react-redux';

import { getUserTierCode } from 'src/redux/redux.selectors';
import { Util } from 'src/util';
import type { ICellViewProps } from 'src/v2/components/molecules/cellView';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';

const useController = () => {
  const navigation = useNavigation<any>();
  const tierCode: string | undefined = useSelector(getUserTierCode);

  const openMobileUpdate = useCallback(() => {
    navigation.navigate(PrivateRoutes.DASHBOARD.CHANGE_MOBILE);
  }, [navigation]);

  const openNameUpdate = useCallback(() => {
    navigation.navigate(PrivateRoutes.DASHBOARD.UPDATE_NAME);
  }, [navigation]);

  const openIdUpdate = useCallback(() => {
    navigation.navigate(PrivateRoutes.PROFILE.DATA.UPDATE_ID);
  }, [navigation]);

  const options = useMemo<ICellViewProps[]>(() => {
    const isNameUpdateEnabled =
      !!tierCode &&
      ![
        Util.Constants.TIER_CODES.VISITOR,
        Util.Constants.TIER_CODES.FAMILY,
        Util.Constants.TIER_CODES.EXTERNAL_FAMILY,
      ].some((restrictedTier) => restrictedTier === tierCode);

    const config: ICellViewProps[] = [
      {
        id: 'mobile',
        title: { key: 'neopProfile.DataU.Label1' },
        onPress: openMobileUpdate,
      },
    ];

    if (isNameUpdateEnabled) {
      config.push({
        id: 'name',
        title: { key: 'neopProfile.DataU.Label2' },
        onPress: isNameUpdateEnabled ? openNameUpdate : undefined,
      });
    }
    config.push({
      id: 'id',
      title: { key: 'neopProfile.DataU.Label3' },
      onPress: openIdUpdate,
    });

    return config;
  }, [tierCode, openMobileUpdate, openNameUpdate, openIdUpdate]);

  return { options };
};

export default useController;
