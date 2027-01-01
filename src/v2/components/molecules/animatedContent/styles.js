import { StyleSheet } from 'react-native';
import { lightShadow } from 'src/features/marketplace/util';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      flex: 1,
    },
    scrollViewContainer: {
      flex: 1,
    },
    contentContainerStyle: {
      flexGrow: 1,
    },
    content: {
      flex: 1,
    },
    topChild: {
      top: 0,
    },
    detailsContainer: {
      paddingHorizontal: 16,
      paddingTop: 10,
      paddingBottom: 0,
      flex: 1,
      ...lightShadow({
        elevation: 8,
        shadowColor: AppStylesV2.background_dark_30,
      }),
      borderTopLeftRadius: 24,
      borderTopRightRadius: 24,
      backgroundColor: AppStylesV2.background_default,
    },
    dragHandle: {
      width: '100%',
      alignItems: 'center',
      paddingVertical: 16,
      paddingBottom: 24,
    },
    dragHandleBar: {
      height: 5,
      width: 40,
      borderRadius: 2.5,
      backgroundColor: AppStylesV2.border_default,
    },
  });

export default styles;