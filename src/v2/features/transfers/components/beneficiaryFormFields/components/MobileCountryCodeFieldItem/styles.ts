import {StyleSheet} from 'react-native';
import {AppStylesV2Type} from 'src/AppV2.style';

const styles = (appStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    fieldContainer: {marginBottom: 16},
    columnContainer: {
      gap: 16,
    },
    countryCodeContainer: {
      width: "28%",
    },
    rowContainer: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: 8,
    },
    phoneInputContainer: {
      flex: 1,
    },
  });

export default styles;
