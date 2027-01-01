import {StyleSheet} from 'react-native';

const styles = (AppStylesV2: any) =>
  StyleSheet.create({
    container: {
      borderRadius: AppStylesV2.border_radius_12,
      overflow: 'hidden',
      borderWidth: 1,
      borderColor: AppStylesV2.border_default,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingVertical: 16,
      paddingHorizontal: 16,
    },
    headerLeft: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
    },
    iconCircle: {
      marginRight: 12,
      width: 32,
      height: 32,
      borderRadius: 16,
      alignItems: 'center',
      justifyContent: 'center',
    },
    title: {
      flex: 1,
    },
    body: {
      paddingHorizontal: 16,
      paddingTop: 4,
      paddingBottom: 16,
      borderTopWidth: 1,
      borderTopColor: AppStylesV2.border_default,
    },
    chevronOpen: {
      transform: [{rotate: '180deg'}],
    },
  });

export default styles;
