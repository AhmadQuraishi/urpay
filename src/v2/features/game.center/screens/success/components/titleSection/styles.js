import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    titleContainer: {
      alignItems: 'center',
      width: '100%',
    },
    titleText: {
      marginTop: 8,
      marginBottom: 24,
    },
    rankBannerWrapper: {
      alignItems: 'center',
      alignSelf: 'center',
      justifyContent: 'center',
      marginBottom:32

    },
    rankBannerIcon: {
      position: 'absolute',
      resizeMode: 'contain',
      alignSelf: 'center',

    },
    rankBannerTextOverlay: {
      alignItems: 'center',
      justifyContent: 'center',
    },
    content_inverted: AppStylesV2.content_inverted,
    border_secondary: AppStylesV2.border_secondary,
    background_action: AppStylesV2.background_action,
  });

export default styles;
