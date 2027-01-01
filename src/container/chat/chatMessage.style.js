//  @flow
import {StyleSheet} from 'react-native';

export const style = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      flex: 0,
      width: 100,
      height: 30,
      alignSelf: 'center',
      justifyContent: 'center',
      marginVertical: 20,
      paddingTop: 3,
      paddingBottom: 3,
      borderRadius: 25,
    },
    chatRow: {
      maxWidth: '80%',
      minWidth: 100,
      paddingVertical: 7,
      paddingHorizontal: 10,
      paddingBottom: 20,
      borderRadius: 15,
    },
    dateContainer: {
      borderRadius: 25,
      backgroundColor: AppStylesV2.content_heading,
      opacity: 0.2,
      position: 'absolute',
      width: '100%',
      height: '100%',
    },
    timeContainer: {
      padding: 3,
      position: 'absolute',
      right: 5,
      bottom: 0,
      alignItems: 'center',
      flexDirection: 'row',
    },
  });
