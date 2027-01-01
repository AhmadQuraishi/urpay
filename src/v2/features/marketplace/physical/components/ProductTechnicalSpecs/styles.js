import {StyleSheet} from 'react-native';
import {lightShadow} from 'src/v2/features/marketplace/util';
const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flex: 1,
      ...lightShadow({
        shadowOpacity: 0.05,
        width: 0,
        height: 1,
        shadowColor: AppStylesV2.background_dark_30,
      }),
      borderRadius: 24,
      paddingHorizontal: AppStylesV2.page_padding,
      paddingVertical: 16,
      backgroundColor: AppStylesV2.background_light,
    },
    listWrapperStyles: {
      borderRadius: 0,
      backgroundColor: AppStylesV2.background_light,
      paddingTop: 0,
    },
    listContainerStyles: {
      paddingTop: 16,
      paddingHorizontal: 0,
      marginHorizontal: 0,
    },
    mb6: {
      marginBottom: 6,
    },
    mv10: {
      marginVertical: 10,
    },
  });
export default styles;
