import { StyleSheet } from 'react-native';
import { AppStylesV2Type } from 'src/AppV2.style';

const styles = (theme: AppStylesV2Type) =>
  StyleSheet.create({
    card: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.page_padding / 2,
    },
    content: {
      flex: 1,
      gap: theme.page_padding / 4,
    },
    balance: {
      flexDirection: 'row',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: theme.page_padding / 4,
    },
    switch: {
      minHeight: 36,
    },
  });

export default styles;
