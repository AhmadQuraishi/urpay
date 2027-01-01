import { StyleSheet } from 'react-native';
import { AppStylesV2Type } from 'src/AppV2.style';

const styles = (theme: AppStylesV2Type) =>
  StyleSheet.create({
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: theme.page_padding / 2,
    },
    labelContainer: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.page_padding / 4,
    },
    label: {
      flex: 1,
    },
  });

export default styles;
