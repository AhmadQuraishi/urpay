// @flow

import {StyleSheet} from 'react-native';
import {useTheme} from 'src/Theme/useTheme';

export const inputFieldHeight = 50;
export const SharedStyles = (AppStylesV2) =>
  StyleSheet.create({
    borderColorValid: {
      borderColor: AppStylesV2.primary,
    },
    borderColorInValid: {
      borderColor: AppStylesV2.content_negative,
    },
    shadowInvalid: {
      shadowColor: AppStylesV2.content_negative,
      shadowOpacity: 0,
    },
    focusedInput: {
      borderWidth: 1,
      borderColor: AppStylesV2.button_primary,
    },
    disabledInput: {
      opacity: 0.5,
    },
    phoneInput: {
      paddingLeft: 30,
    },
    InputField: {
      opacity: 1,
      paddingLeft: 5,
      paddingRight: 5,
      height: inputFieldHeight,
      fontSize: inputFieldHeight / 3.3,
      borderRadius: AppStylesV2.border_radius,
      paddingHorizontal: 15,
      justifyContent: 'center',
      borderWidth: 1,
      borderColor: AppStylesV2.border_default,
      ...AppStylesV2.shadow(),
    },
    selectInputField: {
      fontSize: inputFieldHeight / 3.3,
      fontWeight: '300',
    },
    label: {
      textAlign: 'left',
      marginBottom: 8,
      marginLeft: 2,
    },
    errorMessage: {
      marginTop: 5,
      marginLeft: 3,
      textAlign: 'left',
      color: AppStylesV2.content_negative,
    },
    successMessage: {
      marginTop: 5,
      marginLeft: 3,
      textAlign: 'left',
      color: AppStylesV2.secondary_green,
    },
    promoError: {
      letterSpacing: 0.5,
      fontWeight: '400',
      fontSize: 14,
      lineHeight: 18,
      color: AppStylesV2.content_negative,
    },
  });

/**
 * get Input field main style based on the type.
 * @param styleType
 * @returns {{backgroundColor: string, color: string, borderWidth: number, shadowColor: string}}
 */
export const GetMainFieldType = (styleType: number): any => {
  const {AppStylesV2} = useTheme();
  switch (styleType) {
    case 1:
      return {
        color: AppStylesV2.content_body,
        backgroundColor: AppStylesV2.input_default,
        justifyContent: 'center',
      };
    default:
      return {
        color: AppStylesV2.content_body,
        backgroundColor: AppStylesV2.input_default,
        borderWidth: 1,
        justifyContent: 'center',
      };
  }
};

/**
 * Style input field
 * @returns {[*]}
 */
export const StyleFieldBasedOnProps = (
  isFocused: boolean,
  styleType: number,
  isInvalid: boolean,
  isPhoneField: boolean,
  isDisabled: boolean,
  SharedStyles: any
): any => {
  const result = [SharedStyles.InputField];
  if (isFocused) {
    result.push(SharedStyles.focusedInput);
  }

  if (isDisabled === true) {
    result.push(SharedStyles.disabledInput);
  }

  if (isPhoneField) {
    result.push(SharedStyles.phoneInput);
  }

  if (isInvalid === true) {
    result.push(SharedStyles.borderColorInValid, SharedStyles.shadowInvalid);
  }

  return result;
};

/**
 * get field label style
 * @param styleType
 * @returns {{color: string}}
 * @constructor
 */
export const FieldLabelStyle = (styleType: any): any => {
  const {AppStylesV2} = useTheme();
  switch (styleType) {
    case 1:
      return {
        color: AppStylesV2.content_heading,
      };
    default:
      return {
        color: AppStylesV2.content_paragraph,
      };
  }
};

// ???????
