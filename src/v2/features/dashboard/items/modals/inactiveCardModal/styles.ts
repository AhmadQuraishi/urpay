import {StyleSheet} from 'react-native';
import {AppStylesV2Type} from 'src/AppV2.style';

const styles = (appStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    cardContainer: {
      alignItems: 'center',
      paddingVertical: appStylesV2.page_padding,
    },
    contentContainer: {
      alignItems: 'center',
      paddingTop: 24,
      paddingHorizontal: appStylesV2.page_padding,
    },
    titleTxt: {
      marginBottom: 8,
      textAlign: 'center',
    },
    descriptionTxt: {
      textAlign: 'center',
    },
  });

export default styles;
