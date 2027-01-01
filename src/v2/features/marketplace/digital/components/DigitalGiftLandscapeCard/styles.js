import {StyleSheet} from 'react-native';
import {lightShadow} from 'src/v2/features/marketplace/util';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    cardButton: {
      paddingBottom: AppStylesV2.page_padding,
    },
    cardContainer: {
      paddingVertical: 14,
      paddingHorizontal: 14,
      paddingStart: 16,
      backgroundColor: AppStylesV2.background_light,
      borderRadius: AppStylesV2.border_radius,
      ...lightShadow(),
    },
    cardContent: {
      flexDirection: 'row',
    },
    cardInfo: {
      flexDirection: 'column',
      marginLeft: 8,
      flex: 1,
    },
    occasionText: {
      marginVertical: 4,
    },
    tagStyle: {
      padding: 6,
    },
    loadingMoreContainer: {
      paddingBottom: 100,
    },
    giftsList: {
      paddingHorizontal: AppStylesV2.page_padding,
    },
    topPadding: {
      paddingTop: 12,
    },
  });

export default styles;
