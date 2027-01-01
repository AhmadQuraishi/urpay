import {Dimensions, StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    centeredView: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: AppStylesV2.background_dark_30,
    },
    IconContainer: {
      padding: 10,
      borderRadius: 20,
      justifyContent: 'center',
      alignItems: 'center',
    },
    modalView: {
      margin: 20,
      backgroundColor: AppStylesV2.background_light,
      borderRadius: 20,
      paddingBottom: 12,
      elevation: 5,
      width: Dimensions.get('screen').width * 0.9,
    },
    titleContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 10,
    },
    titleText: {
      fontSize: 20,
      fontWeight: 'bold',
    },
    closeText: {
      fontSize: 20,
      fontWeight: 'bold',
      color: AppStylesV2.content_paragraph,
    },
    line: {
      height: 1,
      width: '100%',
      backgroundColor: AppStylesV2.content_paragraph,
      marginVertical: 10,
    },
    description: {
      fontSize: 16,
      marginBottom: 20,
    },
    buttonContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
    },
    button: {
      width: '50%',
      borderRadius: 16,
      padding: 18,
      marginHorizontal: 10,
      alignItems: 'center',
      justifyContent: 'center',
      minWidth: 100,
      backgroundColor: AppStylesV2.background_light,
    },
    primaryButton: {
      fontWeight: 'bold',
      color: AppStylesV2.background_default,
      fontSize: 13,
    },
    secondaryButton: {
      fontWeight: 'bold',
      color: AppStylesV2.primary,
      fontSize: 13,
    },
    authorButton: {
      backgroundColor: AppStylesV2.secondary_yellow,
    },
  });

export default styles;
