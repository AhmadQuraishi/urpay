import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    wrapper: {
      flexDirection: 'row',
      alignItems: 'center',
      borderRadius: AppStylesV2.border_radius_12,
      gap:8
    },
    container: {
      flex: 1,
    },
    input: {
      marginEnd:AppStylesV2.page_padding * 2.5,
      color: AppStylesV2.content_paragraph,
      iconColor: AppStylesV2.content_action_light,
    },
    clearButton:{
      position: 'absolute',
      right: 16,
      top: 0,
      bottom: 0,
      justifyContent: 'center',
      alignItems: 'center',
    },
    cancelText: {
      marginLeft: 10,
      color: AppStylesV2.content_paragraph,
      fontSize: 16,
    },

    iconStyle: {
      height: 48,
      borderRadius: AppStylesV2.border_radius_12,
      borderColor: AppStylesV2.border_default,
      borderWidth:2,
      justifyContent:'center',
    },

    cancelButton:{
      paddingHorizontal: 0,
      paddingVertical: 0,
    }
  });

export default styles;
