import { StyleSheet } from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    sectionContainer: {
      marginTop: 24,
    },
    sectionLabelContainer: {
      flexDirection: 'row',
      // justifyContent: 'space-between',
      gap: 6,
      alignItems: 'center',
      width: '100%',
    },
    overlayStyle: { backgroundColor: AppStylesV2.bg_color_20 },
    sliderContent: {
      borderTopLeftRadius: 24,
      borderTopRightRadius: 24,
      backgroundColor: AppStylesV2.background_default,
    },
    promoField: { marginTop: 16, flex: 1 },
    messageContainer: {
      flexDirection: 'row',
      justifyContent: 'flex-start',
      alignItems: 'center',
      marginLeft: 12,
      marginTop: 12,
    },
    popupContainer: {
      padding: 16,
      justifyContent: 'space-between',
    },
    popupTitle: {
      marginBottom: 12,
    },
    popupSubTitle: {
      marginBottom: 24,
    },
    emptyPromosText: {
      paddingTop: 16,
      paddingBottom: 32,
      color: AppStylesV2.content_paragraph,
      fontSize: 16,
      fontStyle: 'normal',
      fontWeight: 400,
      letterSpacing: -0.8,
    },
    maxWidth: {
      maxWidth: '75%',
    },
    removeButton: {
      backgroundColor: AppStylesV2.background_light_negative,
    },
  });

export default styles;
