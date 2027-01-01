//@flow

import {useCallback, useEffect} from 'react';
import {StatusBar, Platform} from 'react-native';
import {useFocusEffect} from '@react-navigation/native';

/**
 * Custom hook to manage the status bar settings in URPay App.
 *
 * @param {string} backgroundColor - The background color of the status bar.
 * @param {string} barStyle - The style of the status bar text.
 * @param {boolean} animated - Whether the status bar change should be animated.
 *
 * @example
 * Usage in a component:
 * useStatusBar(AppStylesV2.background_default, 'dark-content');
 */
const useStatusBar = (
  backgroundColor,
  barStyle = 'dark-content',
  animated = true
) => {
  const applyStatusBarSettings = () => {
    const statusBarSettings = {
      backgroundColor,
      barStyle,
      animated,
    };

    // if (Platform.OS === 'android') {
    //   StatusBar.setBackgroundColor(backgroundColor);
    // }

    // StatusBar.setBarStyle(barStyle, animated);

    return StatusBar.pushStackEntry(statusBarSettings);
  };

  useEffect(() => {
    const stackEntry = applyStatusBarSettings();

    return () => {
      StatusBar.popStackEntry(stackEntry);
    };
  }, [backgroundColor, barStyle, animated]);

  const stackEntryFoucs = () => {
    const stackEntry = applyStatusBarSettings();

    return () => {
      StatusBar.popStackEntry(stackEntry);
    };
  };

  useFocusEffect(
    useCallback(() => {
      stackEntryFoucs();
    }, [])
  );
};

export default useStatusBar;
