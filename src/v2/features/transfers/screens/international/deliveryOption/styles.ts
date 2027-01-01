import {StyleSheet} from 'react-native';
import {AppStylesV2Type} from 'src/AppV2.style';

const styles = (appStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    cellViewIconBackground: {
      // The delivery option icons have a hardcoded dark fill (#131922) which
      // matches background_default in dark mode, making them invisible. Use a
      // light neutral circle in dark mode so the icon stays visible, while
      // keeping the original look in light mode.
      backgroundColor: appStylesV2.isDark
        ? appStylesV2.neutrals_100
        : appStylesV2.background_default,
    },
  });

export default styles;
