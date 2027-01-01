import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    navigationItem: {
      alignItems: 'center',
      justifyContent: 'center',
      flex: 1,
      // paddingVertical: 8,
      //   minWidth: 0,
    },
    iconContainer: {
      marginTop: 12,
      marginBottom: 4,
      alignItems: 'center',
      justifyContent: 'center',
      // height: 18,
      // width: 18,
    },
    label: {
      fontSize: 12,
      fontWeight: '400',
      textAlign: 'center',
      // marginTop: 5,
    },
    activeLabel: {
      color: AppStylesV2.content_action_light,
    },
    inactiveLabel: {
      color: AppStylesV2.content_paragraph,
    },
    activeLine: {
      position: 'absolute',
      top: 0,
      height: 2,
      width: '100%',
      backgroundColor: AppStylesV2.content_action_light,
      zIndex: 1,
    },
    activeIcon: AppStylesV2.content_action_light,
    inactiveColor: AppStylesV2.content_paragraph,
    margins: 64,
  });

export default styles;
