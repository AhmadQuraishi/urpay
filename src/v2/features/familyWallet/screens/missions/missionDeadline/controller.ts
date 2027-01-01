import {useCallback} from 'react';
import {useFamilyMember} from '../../../routes/context/familyMemberContext';
import {ADD_MISION} from '../../../routes/context/familyConstants';
import {useNavigation} from '@react-navigation/core';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import moment from 'moment';

const useController = () => {
  const {dispatch} = useFamilyMember();
  const navigation = useNavigation<any>();

  const onSubmit = useCallback(
    (values: Record<string, any>) => {
      const {startDate, endDate} = values.deadline || {};
      if (!startDate || !endDate) return;

      dispatch({
        type: ADD_MISION,
        payload: {
          startDate: moment.utc(startDate).format('YYYY-MM-DD'),
          endDate: moment.utc(endDate).format('YYYY-MM-DD'),
        },
      });

      navigation.navigate(PrivateRoutes.FAMILY_ROUTES.ADD_MISSION_DETAILS);
    },
    [dispatch, navigation],
  );

  return {
    onSubmit,
  };
};

export default useController;