import React, {createContext, useEffect, useState} from 'react';
import {DeviceEventEmitter} from 'react-native';
import {AppStylesV2} from 'src/AppV2.style';
import {getCurrentAppTheme} from 'src/Theme/util';
import {Util} from '../util';
import {useThemeDebugger} from 'src/Theme/useThemeDebugger';

export const ThemeContext = createContext({AppStylesV2});

export const ThemeProvider = ({children}) => {
  useThemeDebugger();

  useEffect(() => {
    const storedCurrentTheme = getCurrentAppTheme() ?? {};
    changeTheme(storedCurrentTheme);
  }, []);
  const [theme, setTheme] = useState({
    AppStylesV2,
  });

  const changeTheme = (newTheme) => {
    try {
      if (newTheme?.json) {
        const themeData = JSON.parse(newTheme?.json) ?? '{}';
        setTheme({AppStylesV2: {...AppStylesV2, ...themeData}});
        // setTheme({AppStylesV2});
      }
    } catch (e) {
      console.log('setTheme Issue', e);
    }
  };

  useEffect(() => {
    const handleThemeChange = (newTheme) => {
      changeTheme(newTheme);
    };
    const unsubscribe = DeviceEventEmitter.addListener(
      Util.Constants.THEME.APP_THEME,
      handleThemeChange
    );

    return () => unsubscribe.remove();
  }, []);

  return (
    <ThemeContext.Provider value={{...theme}}>{children}</ThemeContext.Provider>
  );
};
