import {StyleSheet} from 'react-native';

const styles = (AppStylesV2: any) =>
  StyleSheet.create({
    card: {
      paddingHorizontal: 0,
      paddingVertical: 0,
      overflow: 'hidden',
    },
    imageContainer: {
      overflow: 'hidden',
    },
    image: {
      width: '100%',
      height: '100%',
      zIndex: -2,
    },
    overlayText: {
      marginVertical: AppStylesV2.page_padding,
      marginHorizontal: AppStylesV2.page_padding,
      position: 'absolute',
      color: AppStylesV2.content_inverted,
    },
    contentRow: {
      flexDirection: 'row',
      marginHorizontal: 16,
      marginVertical: 16,
      alignItems: 'center',
      gap: 8,
    },
    textColumn: {
      gap: 4,
      flex: 4.2,
    },
    rightColumn: {
      gap: 4,
      flex: 2,
      alignItems: 'flex-end',
    },
  });

export default styles;
