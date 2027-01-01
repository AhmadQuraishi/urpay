import {StyleSheet} from 'react-native';
import {lightShadow} from 'src/v2/features/marketplace/util';
const styles = (AppStylesV2) =>
  StyleSheet.create({
    button: {
      borderRadius: 50,
      ...lightShadow(),
      marginVertical: 8,
      marginEnd: 8,
    },
    storefrontButtonView: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: 8,
      paddingHorizontal: 10,
      borderRadius: 50,
      columnGap: 6,
      backgroundColor: AppStylesV2.button_inverted,
    },
    selectedButton: {
      backgroundColor: AppStylesV2.border_action,
    },
    flagIcon: {
      width: 27,
      height: 27,
      borderRadius: 17,
      borderWidth: 1.5,
      borderColor: AppStylesV2.border_action,
    },
    flagIconSelected: {
      borderColor: AppStylesV2.content_inverted,
    },
  });

export default styles;
