import {StyleSheet} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    //========== More Nav ===========
    container: {},
    mainTitleWrapper: {
      height: 50,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    iconAndLabel: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingTop: 5,
      paddingBottom: 5,
      borderRadius: 5,
      flex: 1,
      justifyContent: 'flex-start',
    },
    activeTitle: {
      backgroundColor: AppStylesV2.primary,
    },
    versionContainer: {
      alignItems: 'center',
      paddingHorizontal: AppStylesV2.page_padding,
      paddingBottom: 40,
    },
  });

export default style;
