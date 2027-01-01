import {StyleSheet} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      width: '100%',
      // backgroundColor: AppStylesV2.secondary_green,
      flexDirection: 'column',
      alignItems: 'center',
      // marginTop: 20,
    },
    messageContainer: {
      color: AppStylesV2.content_body,
      flexDirection: 'column',
    },
    dateTimeText: {
      marginTop: 20,
      marginBottom: 10,
      color: AppStylesV2.content_body,
      textAlign: 'center',
    },
  });

export default style;
