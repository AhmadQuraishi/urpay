import {useCallback} from 'react';
import {Linking} from 'react-native';
import {Util} from 'urpay/utils/index';
import AppContext from 'urpay/utils/AppContext';
import GameCenterConfig from '../../utils/config';
import gameCenterAnalytics from '../../utils/analytics';
import {EVENTS_NAME, MORE_ATTEMPTS_CLICK} from '../../utils/constants';

const useController = () => {
  const fetchData = useCallback(async () => {
    const moreLives = GameCenterConfig.getInstance()
      .getMoreLives()
      .filter((service: any) => Util.Functions.IsItemEntitled(service.pageKey).entitled);
    return {data: moreLives, pagination: undefined as any};
  }, []);

  const handleServicePress = useCallback((service: any) => {
    Linking.openURL(service.cta);
    AppContext.put(MORE_ATTEMPTS_CLICK, service, true);
    gameCenterAnalytics.logEvent(EVENTS_NAME.MORE_SELECT_ITEM_ATTEPTS, {
      service_name: service?.name,
    });
  }, []);

  return {handleServicePress, fetchData};
};

export default useController;
