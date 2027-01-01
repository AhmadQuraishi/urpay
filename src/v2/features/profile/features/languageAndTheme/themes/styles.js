import { StyleSheet } from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    gradientContainer: {
      flex: 1,
    },
    container: {
      flex: 1,
      alignItems: 'center',
    },
    previewContainer: {
      alignItems: 'center',
      marginBottom: 16,
      marginTop: 50,
    },
    descriptionText: {
      color: AppStylesV2.content_subtitle,
      textAlign: 'start',
      alignSelf: 'start',
      marginTop: 8,
      marginHorizontal: 0,
      minHeight: 42,
    },
    themesContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      gap: 20,
      paddingBottom: 20,
    },
    themeItem: {
      borderColor: 'transparent',
      borderRadius: 45,
      width: 45,
      height: 45,
      borderWidth: 2,
      padding: 4,
      justifyContent: 'center',
      alignItems: 'center',
    },
    themeItemSelected: {
      borderColor: AppStylesV2.primary,
      borderRadius: 45,
      width: 45,
      height: 45,
      borderWidth: 2,
      padding: 4,
      justifyContent: 'center',
      alignItems: 'center',
    },
    themeThumbnail: {
      width: '100%',
      height: '100%',
    },
    checkmarkContainer: {
      position: 'absolute',
      top: 4,
      right: 4,
      width: 20,
      height: 20,
      borderRadius: 10,
      backgroundColor: AppStylesV2.secondary_yellow,
      alignItems: 'center',
      justifyContent: 'center',
    },
    screen: {
      backgroundColor: 'transparent',
    },
    backgroundImage: {
      top: -1,
      bottom: -1,
      right: -1,
      left: -1,
      position: 'absolute',
    },
    footer: {
      backgroundColor: 'transparent',
      width: '100%',
      position: 'absolute',
      bottom: 12,
    },
  });

export default styles;
