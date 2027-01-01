//@flow

import {StyleSheet} from 'react-native';
import {I18nManager} from 'react-native';

/**
 * Custom hook to get font styles based on the text direction.
 *
 * @returns {object} An object containing styles for different font weights.
 *
 * @example
 * const fontStyles = useUrpayFont();
 *
 * // Usage in a component
 * <Text

 style={fontStyles.base}>Base Font</Text>
 * <Text

 style={fontStyles.bold}>Bold Font</Text>
 * <Text

 style={fontStyles.regular}>Regular Font</Text>
 * <Text

 style={fontStyles.light}>Light Font</Text>
 */
const useUrpayFont = () => {
  const baseFont = I18nManager.isRTL ? 'SF Arabic' : 'SF Pro';

  const styles = StyleSheet.create({
    base: {
      fontFamily: baseFont,
    },
    bold: {
      fontFamily: baseFont,
      fontWeight: I18nManager.isRTL ? '800' : '600',
    },
    regular: {
      fontFamily: baseFont,
      fontWeight: '500',
    },
    light: {
      fontFamily: baseFont,
      fontWeight: '400',
    },
  });

  return styles;
};

export default useUrpayFont;
