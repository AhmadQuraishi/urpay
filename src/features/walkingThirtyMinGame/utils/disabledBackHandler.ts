import {useEffect} from 'react';
import {BackHandler} from 'react-native';

export const useDisableAndroidBack = () => {
  useEffect(() => {
    const backAction = () => {
      // Return true to prevent default back action
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction
    );

    return () => backHandler.remove();
  }, []);
};
