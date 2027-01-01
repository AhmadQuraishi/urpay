import moment from 'moment';
import { useCallback, useMemo } from 'react';
import { useNavigation } from '@react-navigation/core';
import { useSelector } from 'react-redux';

import { getUserDetails, getUserIsIdExpired } from 'src/redux/redux.selectors';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';

const useController = () => {
  const navigation = useNavigation<any>();
  const isIdExpired: boolean | undefined = useSelector(getUserIsIdExpired);
  const userDetails: { poiExpiryDate?: string } | undefined =
    useSelector(getUserDetails);

  const isIdValid = useMemo(() => isIdExpired === false, [isIdExpired]);

  const expiryDate = useMemo(() => {
    const dateOnly = userDetails?.poiExpiryDate?.split('T')[0];
    if (!dateOnly) {
      return undefined;
    }

    const parsedDate = moment(dateOnly, ['YYYY-MM-DD', 'YYYY:MM- DD'], true);
    return parsedDate.isValid() ? parsedDate.format('MM/DD/YYYY') : undefined;
  }, [userDetails?.poiExpiryDate]);

  const startIdUpdate = useCallback(() => {
    navigation.navigate(PrivateRoutes.DASHBOARD.UPDATE_EXPIRED_ID_KYC);
  }, [navigation]);

  return { isIdValid, expiryDate, startIdUpdate };
};

export default useController;
