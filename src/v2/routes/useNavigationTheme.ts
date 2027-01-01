import {useMemo} from 'react';
import {I18nManager} from 'react-native';
import type {Theme} from '@react-navigation/native';
import {useTheme} from 'src/Theme/useTheme';

/**
 * Builds a React Navigation theme from the app's custom theme (AppStylesV2)
 * and font family. Driving `dark` from `AppStylesV2.isDark` keeps native
 * surfaces (e.g. the iOS native tab bar glass) in sync with the app's dark mode.
 */
export const useNavigationTheme = (): Theme => {
  const {AppStylesV2} = useTheme();

  return useMemo(() => {
    const baseFont = I18nManager.isRTL ? 'SF Arabic' : 'SF Pro';

    return {
      dark: !!AppStylesV2?.isDark,
      colors: {
        primary: AppStylesV2?.primary,
        background: AppStylesV2?.background_default,
        card: AppStylesV2?.background_light,
        text: AppStylesV2?.content_body,
        border: AppStylesV2?.border_default,
        notification: AppStylesV2?.primary,
      },
      fonts: {
        regular: {fontFamily: baseFont, fontWeight: '400'},
        medium: {fontFamily: baseFont, fontWeight: '500'},
        bold: {fontFamily: baseFont, fontWeight: '600'},
        heavy: {fontFamily: baseFont, fontWeight: '700'},
      },
    };
  }, [AppStylesV2]);
};

export default useNavigationTheme;
