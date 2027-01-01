import {useEffect} from 'react';
import {BackHandler} from 'react-native';

export function useAbsherBackBlock(): void {
  useEffect(() => {
    const subscription = BackHandler.addEventListener(
      'hardwareBackPress',
      () => true
    );

    return () => subscription.remove();
  }, []);
}
