import {StyleSheet} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    rowMainContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    rowImageContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      maxWidth: '75%',
    },
    counter: {
      backgroundColor: AppStylesV2.secondary_yellow,
      height: 20,
      width: 20,
      borderRadius: 20 / 2,
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: 5,
    },
    mainContainer: {
      alignItems: 'center',
      justifyContents: 'center',
      selfAlign: 'canter',
      height: '100%',
    },

    emptyListContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: 20,
    },
    list: {
      paddingTop: 15,
      paddingHorizontal: 15,
      marginBottom: 40,
    },
  });

export default style;
