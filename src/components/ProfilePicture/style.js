import {StyleSheet} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      alignItems: 'center',
    },
    mainContainerRowView: {
      flexDirection: 'row',
    },
    userName: {
      color: AppStylesV2.content_heading,
      marginTop: 5,
      textAlign: 'center',
    },
    userNameRowView: {
      marginLeft: 10,
    },
    editCircle: {
      backgroundColor: AppStylesV2.background_light,
      borderRadius: 50,
      width: 30,
      height: 30,
      padding: 10,
      justifyContent: 'center',
      alignItems: 'center',
      marginLeft: -20,
      marginTop: 20,
    },
  });

export default style;
