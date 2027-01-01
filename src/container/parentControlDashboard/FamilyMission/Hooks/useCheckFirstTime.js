import AsyncStorage from '@react-native-async-storage/async-storage';
import * as React from 'react';
import {Util} from 'urpay/utils';
export const useCheckFirstTime = () => {
  const [isFirsTime, setFirsTime] = React.useState(false);
  const GetFirsTime = async () => {
    let firstTime = false;
    await AsyncStorage.getItem(
      Util.Constants.ASYNC_STORAGE_KEYS.HIDE_MISSION_TUTORIAL
    ).then((val) => {
      firstTime = val !== 'true';
    });
    setFirsTime(firstTime);
  };
  return {
    isFirsTime: isFirsTime,
    GetFirsTime,
  };
};
