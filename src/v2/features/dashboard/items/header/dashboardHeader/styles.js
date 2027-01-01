import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      gap: 8,
      alignItems: 'center',
      marginBottom: 8,
    },
    useName: {color: AppStylesV2.content_inverted},
    subContainer: {flexDirection: 'column', gap: 4},
    subContainerKid: {flexDirection: 'column'},
    mokafaa: {
      flexDirection: 'row',
      gap: 4,
      alignItems: 'center',
      color: AppStylesV2.secondary_yellow,
    },
    verticalSwap: {
      height: 15,
      overflow: 'hidden',
    },
  });

export default styles;
