import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    image: {width: 22, height: 22},
    card: {
      flex: 1,
      height: 72,
      marginVertical: 12,
      marginHorizontal: AppStylesV2.page_padding,
      paddingHorizontal: 24,
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: AppStylesV2.background_light,
      borderRadius: AppStylesV2.border_radius,
    },
    cardSelected: {
      borderColor: AppStylesV2.border_action,
      borderWidth: 2,
      borderRadius: AppStylesV2.border_radius,
    },

    container: {flexDirection: 'row', alignItems: 'center', gap: 8, flex: 1},
    doubleTextContatiner: {flexDirection: 'column', gap: 2, flex: 1},
    scoreContainer: {flexDirection: 'row', gap: 4},
    text: {},
  });

export default styles;
