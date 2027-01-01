// @flow
import { StyleSheet } from 'react-native';
import { Util } from 'urpay/utils';

export const inputFieldHeight = 62;
export const SharedStyles: any = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      height: inputFieldHeight,
      borderRadius: AppStylesV2.border_radius,
      paddingVertical: 10,
      paddingHorizontal: 16,
      justifyContent: 'center',
      backgroundColor: AppStylesV2.input_default,
      borderWidth: 1,
      borderColor: AppStylesV2.border_default,
      ...AppStylesV2.shadow(),
    },
    InValidInput: {
      backgroundColor: `rgba(${Util.Functions.HexToRgb(
        AppStylesV2.background_negative
      )},0.1)`,
      justifyContent: 'center',
      borderWidth: 0,
      color: AppStylesV2.content_negative,
    },
    focusedInput: {
      borderWidth: 1,
      borderColor: AppStylesV2.primary,
    },
    disabledInput: {
      backgroundColor: `rgba(${Util.Functions.HexToRgb(
        AppStylesV2.content_paragraph
      )},0.05)`,
      borderColor: `rgba(${Util.Functions.HexToRgb(
        AppStylesV2.content_paragraph
      )},0.05)`,
      borderWidth: 0,
      shadowOpacity: 0,
      shadowRadius: 0,
      elevation: 0,
    },
    selectInputField: {
      fontSize: inputFieldHeight / 3.3,
      fontWeight: '300',
      color: AppStylesV2.content_heading,
    },
    label: {
      textAlign: 'left',
      // marginBottom: 8,
      marginLeft: 2,
      // top: 15,
      fontSize: 16,
    },
    errorMessage: {
      marginTop: 5,
      marginLeft: 3,
      textAlign: 'left',
    },
    errorValidationIcon: {
      width: 15,
      height: 15,
      borderRadius: 20,
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: 5,
      marginLeft: 3,
      textAlign: 'left',
      borderWidth: 0.5,
      borderColor: AppStylesV2.content_negative,
    },
    textStyle: {
      fontSize: 16,
      padding: 0,
    },
    hintContainer: {
      marginTop: 8,
      flexDirection: 'row',
      alignItems: 'center',
    },
  });

/**
 * Style input field
 * @returns {[*]}
 */
export const StyleFieldBasedOnProps = (
  isFocused: boolean,
  isInvalid: boolean,
  isDisabled: boolean,
  SharedStyles: any
): any => {
  const result = [SharedStyles.mainContainer];
  if (isFocused) {
    result.push(SharedStyles.focusedInput);
  }
  if (isDisabled === true) {
    result.push(SharedStyles.disabledInput);
  }

  if (isInvalid === true) {
    result.push(SharedStyles.InValidInput);
  }

  return result;
};
