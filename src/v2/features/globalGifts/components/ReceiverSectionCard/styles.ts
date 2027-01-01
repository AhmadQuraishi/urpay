import {StyleSheet} from 'react-native';
import {AppStylesV2Type} from 'src/AppV2.style';

const styles = (appStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    card: {
      backgroundColor: appStylesV2.background_light,
      borderRadius: 16,
      padding: 16,
      overflow: 'hidden',
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    title: {
      flex: 1,
      paddingVertical: 2,
    },
    chevronCollapsed: {
      transform: [{rotate: '180deg'}],
    },
    // Cancels FormBuilder's trailing field and section bottom margins.
    formWrapper: {
      marginBottom: -40,
    },
    hidden: {
      display: 'none',
    },
  });

export default styles;
