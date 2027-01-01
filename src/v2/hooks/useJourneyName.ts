import {useMemo} from 'react';
import {useNavigation} from '@react-navigation/native';
import AppContext from 'urpay/utils/AppContext';

export const useJourneyName = (): string => {
  const navigation = useNavigation<any>();

  return useMemo(() => {
    try {
      const parentState = navigation.getParent()?.getState();
      const parentName = parentState?.routes[parentState.index]?.name;
      return parentName || AppContext.getCurrentRoute();
    } catch (error) {
      console.log('useJourneyName error:', error);
      return '';
    }
  }, [navigation]);
};
