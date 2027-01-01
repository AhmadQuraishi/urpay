import {StyleSheet} from 'react-native';
import {AppStylesV2Type} from 'src/AppV2.style';

const styles = (appStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    headerView: {
      width: '100%',
      gap: 24,
      marginBottom: 8,
    },
    sectionTitle: {
      marginTop: 8,
    },
  });

export default styles;
