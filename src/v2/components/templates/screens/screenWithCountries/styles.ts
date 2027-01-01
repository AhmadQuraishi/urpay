import {StyleSheet} from 'react-native';

const styles = (_AppStylesV2: any) =>
  StyleSheet.create({
    sectionListContent: {
      paddingBottom: 40,
    },
    countryItem: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 14,
      paddingHorizontal: 16,
    },
    flagContainer: {
      marginRight: 12,
    },
    countryName: {
      flex: 1,
    },
  });

export default styles;
