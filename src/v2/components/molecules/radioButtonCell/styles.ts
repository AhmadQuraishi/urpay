import {StyleSheet} from 'react-native';

const styles = (AppStylesV2: any) =>
  StyleSheet.create({
    container: {
      marginBottom: 8,
      backgroundColor: AppStylesV2.background_light,
      borderRadius: 16,
      overflow: 'hidden',
    },
    radioButton: {
      margin: 0,
      width: '100%',
    },
    contentWithPrice: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
      justifyContent: 'space-between',
      gap: 12,
    },
    textContent: {
      flex: 1,
      gap: 4,
    },
    subtitleRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
      flexWrap: 'wrap',
    },
    rightContainer: {
      alignItems: 'flex-end',
      justifyContent: 'center',
      paddingRight: 8,
    },
  });

export default styles;

