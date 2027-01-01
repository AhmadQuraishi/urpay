import {StyleSheet} from 'react-native';
import {AppStylesV2Type} from 'src/AppV2.style';

const styles = (appStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    sectionTitle: {
      color: appStylesV2.content_heading,
      marginBottom: appStylesV2.field_top_padding,
    },
    countryField: {
      backgroundColor: appStylesV2.background_disabled,
    },
    emptyCurrencies: {
      color: appStylesV2.content_paragraph,
      marginBottom: appStylesV2.field_top_padding,
    },
  });

export default styles;
