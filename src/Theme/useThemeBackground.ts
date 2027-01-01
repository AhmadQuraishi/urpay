import {LottieAnimationName} from 'src/v2/components/atoms/media/lottie/constants';
import AppContext from 'urpay/utils/AppContext';
import {Util} from '../util';
import {ThemeDataType} from './util/types';

// src/Theme/useThemeBackground.ts
export function useThemeBackground(): LottieAnimationName {
  try {
    const themeData: ThemeDataType = AppContext.get(
      Util.Constants.THEME.APP_THEME,
      true
    );

    if(themeData?.id.includes('premium')){
        return 'PremiumBackground'
    }

    if(themeData?.id.includes('kid')){
        return 'KidBackground'
    }

    if (themeData?.isDark) {
      return 'DarkBackground';
    }
    return 'LightBackground';
  } catch (e) {
    console.log('Error fetching theme data:', e);
    return 'LightBackground';
  }
}