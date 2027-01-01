import {StyleSheet} from 'react-native';
import {widthPercentageToDP} from 'react-native-responsive-screen';
import {AppStylesV2Type} from 'src/AppV2.style';

const styles = (appStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    valueSpace: {
      height: 5,
    },
    topSpace: {
      height: 15,
    },
    separator: {
      borderBottomColor: appStylesV2.border_default,
      borderBottomWidth: 0.8,
      width: widthPercentageToDP(83),
    },
  });

export default styles;
