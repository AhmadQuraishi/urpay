import {StyleSheet} from 'react-native';
import {AppStylesV2Type} from 'src/AppV2.style';

const styles = (appStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    switcher: {
      flex: 0,
      height: 48,
      marginBottom: appStylesV2.page_padding,
    },
    card: {
      backgroundColor: appStylesV2.background_light,
      borderRadius: 16,
      paddingHorizontal: appStylesV2.page_padding,
      paddingVertical: 12,
      gap: 12,
      marginBottom: 12,

    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    topRow: {
      alignItems: 'flex-start',
    },
    titles: {
      flex: 1,
      gap: 4,
    },
    tag: {
      borderRadius: 100,
      paddingHorizontal: 8,
      paddingVertical: 4,

    },
  });

export default styles;
