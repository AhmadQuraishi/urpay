import {useCallback} from 'react';
import {BackHandler} from 'react-native';
import {useFocusEffect} from '@react-navigation/native';

export const useDisableBackButton = (disabled: boolean = true): void => {
  useFocusEffect(
    useCallback(() => {
      if (!disabled) {
        return undefined;
      }

      const onBackPress = () => true;

      const subscription = BackHandler.addEventListener(
        'hardwareBackPress',
        onBackPress
      );

      return () => subscription.remove();
    }, [disabled])
  );
};
