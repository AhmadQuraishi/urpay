// @flow

import {useCallback} from 'react';
import {BackHandler} from 'react-native';
import {useFocusEffect} from '@react-navigation/core';

/**
 * Custom hook to disable Android hardware back button
 * @param {boolean} disabled - Whether to disable the back button (default: true)
 */
export const useDisableBackButton = (disabled: boolean = true): void => {
  useFocusEffect(
    useCallback(() => {
      if (!disabled) {
        return;
      }

      const onBackPress = () => {
        // Return true to prevent default back behavior
        return true;
      };

      const subscription = BackHandler.addEventListener(
        'hardwareBackPress',
        onBackPress,
      );

      return () => {
        subscription?.remove?.();
      };
    }, [disabled])
  );
};
