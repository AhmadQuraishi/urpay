import {StyleSheet} from 'react-native';
import {Util} from 'urpay/utils';

const height = 50;
const style = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      flexDirection: 'row',
      height: height,
      borderRadius: height / 2,
      backgroundColor: AppStylesV2.background_light,
      overflow: 'hidden',
    },
    heightlightItem: {
      flex: 1,
      alignItems: 'center',
      borderRadius: height / 2,
      justifyContent: 'center',
    },
    activeTab: {
      backgroundColor: AppStylesV2.button_primary,
    },
    itemText: {
      color: AppStylesV2.content_heading,
    },

    activeItemText: {
      color: AppStylesV2.content_inverted,
    },
    //-------------- Underline --------
    mainContainerUnderlineStyle: {
      flexDirection: 'row',
      height: height,
      overflow: 'hidden',
    },
    activeTabUnderline: {
      borderBottomColor: AppStylesV2.border_action,
    },
    activeItemTextUnderline: {
      color: AppStylesV2.border_action,
    },
    heightlightItemUnderline: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      borderBottomWidth: 3,
      borderBottomColor: `rgba(${Util.Functions.HexToRgb(
        AppStylesV2.border_action
      )},0.3)`,
    },
    //------------ multiple Options ----------
    mainContainerMultipleOption: {
      flexDirection: 'row',
      height: height,
      overflow: 'hidden',
    },
    activeTabMultipleOption: {
      backgroundColor: AppStylesV2.button_primary,
    },
    activeItemTextMultipleOption: {
      color: AppStylesV2.content_inverted,
    },
    notActiveTabMultipleOption: {
      backgroundColor: AppStylesV2.background_light,
      borderWidth: 1,
      borderColor: AppStylesV2.border_secondary,
    },
    notActiveItemTextMultipleOption: {
      color: AppStylesV2.border_secondary,
    },
    heightlightItemMultipleOption: {
      height: 30,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: height / 2,
      minWidth: 90,
      marginRight: 10,
      paddingHorizontal: 10,
      backgroundColor: `rgba(${Util.Functions.HexToRgb(
        AppStylesV2.border_secondary
      )},0.1)`,
    },
  });

export default style;
