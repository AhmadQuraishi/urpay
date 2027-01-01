import {useCallback, useMemo} from 'react';
import {useNavigation, useRoute} from '@react-navigation/core';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

type DisputeSuccessParams = {
  claimId: string;
};

const useController = () => {
  const navigation = useNavigation<any>();
  const route = useRoute();
  const params = route.params as DisputeSuccessParams;

  const {claimId} = params || {};

  const onDone = useCallback(() => {
    navigation.navigate(PrivateRoutes.DASHBOARD.AllTransactionList);
  }, [navigation]);

  return useMemo(
    () => ({
      claimId,
      onDone,
    }),
    [claimId, onDone]
  );
};

export default useController;
