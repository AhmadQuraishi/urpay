import {StyleSheet} from 'react-native';
import {AppStylesV2Type} from 'src/AppV2.style';

const styles = (appStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    container: {
      flex: 1,
      paddingHorizontal: 0,
      paddingVertical: 0,
      backgroundColor: appStylesV2.background_default,
      borderWidth: 1,
      borderColor: appStylesV2.neutrals_100,
      borderRadius: 12,
      overflow: 'hidden',
    },
    imageWrapper: {
      width: '100%',
      aspectRatio: 1.2,
      borderTopLeftRadius: 12,
      borderTopRightRadius: 12,
    },
    image: {
      width: '100%',
      height: '100%',
    },
    infoWrapper: {
      width: '100%',
      padding: 12,
      minHeight: 60,
      backgroundColor: appStylesV2.background_light,
    },
    textGroup: {
      width: '100%',
    },
    priceGroup: {
      width: '100%',
      marginTop: 8,
      gap: 4,
    },
    title: {
      width: '100%',
      textAlign: 'left',
      minHeight: 40,
    },
    category: {
      width: '100%',
      marginTop: 4,
      textAlign: 'left',
    },
  });

export default styles;
