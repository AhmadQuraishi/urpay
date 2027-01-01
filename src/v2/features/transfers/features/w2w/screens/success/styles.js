import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    childrenContainer: {},
    dashedSeparator: {
      borderWidth: 1,
      borderColor: AppStylesV2.neutrals_200,
      borderStyle: 'dashed',
      marginTop: 16,
      marginBottom: 32,
    },
    beneficiaryContainer: {
      paddingTop: AppStylesV2.page_padding,
      backgroundColor: AppStylesV2.background_light,
      borderRadius: AppStylesV2.border_radius,
      paddingVertical: AppStylesV2.page_padding,
    },
    transparentBg: {
      backgroundColor: 'transparent',
    },
    content_heading: AppStylesV2.content_heading,
  });

export default styles;
