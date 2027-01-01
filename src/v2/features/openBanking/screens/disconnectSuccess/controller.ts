import {useCallback} from 'react';
import {CommonActions, useNavigation, useRoute} from '@react-navigation/core';
import {OpenBankingRouteNames} from '../../routes/list';

type RouteParams = {
  consentName?: string;
};

export const useController = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const consentName =
    ((route?.params ?? {}) as RouteParams)?.consentName || '';

  const onDone = useCallback(() => {

    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [
          {
            name: OpenBankingRouteNames.CONNECTED_SERVICES,
            params: {selectedTabIndex: 1},
          },
        ],
      })
    );
  }, [navigation]);

  return {consentName, onDone};
};
