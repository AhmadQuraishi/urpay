import React from 'react';
import {Platform, StyleSheet, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import {Util} from 'urpay/utils';
import {useTheme} from 'src/Theme/useTheme';

const ScreenWrapper = ({children}) => {
  const {AppStylesV2} = useTheme();

  let bottom = Util.Functions.IsIOS() ? 56 : 16,
    top = 0;

  try {
    const insets = useSafeAreaInsets();
    bottom = insets.bottom;
    top = insets.top;
  } catch (error) {}

  return (
    <View style={styles.root}>
      <LinearGradient
        start={{x: 0, y: 0}}
        end={{x: 1, y: 1}}
        colors={AppStylesV2.gradiant_color_1}
        style={StyleSheet.absoluteFill}
      />
      <View
        style={{
          flex: 1,
          width: '100%',
          paddingTop: top,
          paddingBottom: Platform.OS === 'android' ? 24 : bottom,
          paddingHorizontal: AppStylesV2.page_padding,
        }}>
        {children}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
});

export default ScreenWrapper;
