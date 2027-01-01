import {StyleSheet, I18nManager} from 'react-native';
import {FIELD_STATE_TYPES} from './constants';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    wrapper: {
      flexDirection: 'row',
      alignItems: 'center',
      minHeight: 62,
      width: '100%',
    },
    container: {
      flexGrow: 8,
      borderRadius: AppStylesV2.border_radius_12,
      paddingHorizontal: 4,
      borderWidth: 2,
      borderColor: AppStylesV2.border_default,
    },
    disabled: {
      backgroundColor: AppStylesV2.neutrals_100,
      opacity: 0.6,
      borderWidth: 2,
    },
    focused: {
      borderColor: AppStylesV2.border_default,
    },

    [FIELD_STATE_TYPES.DEFAULT]: {
      borderColor: AppStylesV2.border_default,
      backgroundColor: AppStylesV2.input_default,
    },
    [FIELD_STATE_TYPES.FOCUSED]: {
      borderColor: AppStylesV2.border_action,
      backgroundColor: AppStylesV2.input_default,
    },
    [FIELD_STATE_TYPES.DISABLED]: {
      borderColor: AppStylesV2.border_default,
      backgroundColor: AppStylesV2.input_default,
    },
    [FIELD_STATE_TYPES.ERROR]: {
      borderColor: AppStylesV2.content_negative,
      backgroundColor: AppStylesV2.input_default,
    },
    [FIELD_STATE_TYPES.SUCCESS]: {
      borderColor: AppStylesV2.content_positive,
      backgroundColor: AppStylesV2.background_light_positive,
    },
    startElement: {
      flexGrow: 2,
      marginEnd: 8,
    },
    endElement: {
      marginEnd: 16,
    },
    inputContent: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
    },

    multiLineInputContent: {
      flex: 1,
      flexDirection: 'row',
      marginTop: 10,
    },

    inputContainer: {
      flex: 1,
      gap: 2,
    },
    floatingPlaceholder: {
      position: 'relative',
      alignItems: 'flex-start',
    },
    label: {
      fontSize: 10,
      marginStart: 8,
      fontWeight: '400',
      zIndex: 900,
    },
    input: {
      fontSize: 16,
      color: AppStylesV2.content_heading,
      marginHorizontal: 8,
      fontWeight: '400',
      textAlign: I18nManager.isRTL ? 'right' : 'left',
    },
    defaultInput: {
      flex: 1,
      fontSize: 16,
      color: AppStylesV2.content_heading,
      marginHorizontal: 8,
      fontWeight: '400',
      textAlign: I18nManager.isRTL ? 'right' : 'left',
    },
    hintContainer: {
      marginTop: 8,
      flexDirection: 'row',
      alignItems: 'center',
    },
    hintList: {
      flexDirection: 'column',
      alignItems: 'flex-start',
      gap: 4,
    },
    startIcon: {
      marginStart: 4,
      // marginEnd: 8,
    },
    iconButton: {
      justifyContent: 'center',
      alignItems: 'center',
    },
    iconButtonWithEndElement: {
      marginEnd: 4,
    },
    iconButtonWithoutEndElement: {
      marginEnd: 0,
      alignSelf: 'center',
    },
    charCountContainer: {
      position: 'absolute',
      bottom: 8,
      end: 8,
    },
    charCountText: {
      fontSize: 12,
    },
    multiLineContent: {
      textAlignVertical: 'top',
    },
    primaryColor: AppStylesV2.primary,
    errorColor: AppStylesV2.content_negative,
    headingColor: AppStylesV2.content_heading,
    successColor: AppStylesV2.content_positive,
    contentColor: AppStylesV2.content_paragraph,
    disabledColor: AppStylesV2.content_disabled,
    placeholderColor: AppStylesV2.content_paragraph,
    counter:{
      marginTop: 4,
      alignSelf: 'flex-end',
    }
  });

export default styles;
