import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    card: {
      flex: 1,
      borderRadius: 12,
    },
    cardContent: {
      flex: 1,
      justifyContent: 'space-between',
    },
    imageContainer: {},
    image: {
      width: 92,
      height: 92,
      alignSelf: 'center',
      resizeMode: 'cover',
    },
    badgeContainer: {
      position: 'absolute',
      top: 8,
      backgroundColor: AppStylesV2.primary_200,
      height: 20,
      paddingVertical: 4,
      paddingHorizontal: 8,
      borderTopEndRadius: 8,
      borderBottomEndRadius: 8,
    },
    badgeText: {
      color: AppStylesV2.background_light,
    },
    infoButton: {
      position: 'absolute',
      top: 8,
      end: 8,
      zIndex: 1,
    },
    descriptionContainer: {
      marginVertical: 8,
    },
    content_paragraph: AppStylesV2.content_paragraph,
    content_action: AppStylesV2.content_action,
    content_body: AppStylesV2.content_body,
    button_tertiary: AppStylesV2.button_tertiary,
    background_light: AppStylesV2.background_light,
    background_default: AppStylesV2.background_default,
    content_inverted: AppStylesV2.content_inverted,
  });

export default styles;
