import {Platform, StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    screenStyle: {gap: 16, paddingBottom: Platform.OS === 'ios' ? 48 : 0},
    footerStyle: {paddingBottom: 0},
    stroke: AppStylesV2.primary,
    vCashAvatar: {
      width: 36,
      height: 36,
    },
    gridStyle: {
      flexWrap: 'wrap',
      flexDirection: 'row',
      gap: 16,
      justifyContent: 'flex-start',
      alignItems: 'flex-start',
      alignItems:"stretch"
    },
    serviceItem: {
      width: '30%',
      paddingVertical: 10,
      paddingHorizontal: 10,
      justifyContent: 'center',
    },
  });

export default styles;
