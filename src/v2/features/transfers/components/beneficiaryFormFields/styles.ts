/**
 * BeneficiaryFormFields styles
 */

import {StyleSheet} from 'react-native';

export const styles = (AppStylesV2: any) =>
  StyleSheet.create({
    container: {marginTop: 8},
    fieldContainer: {marginBottom: 16},
    countryCodeContainer: {
      width: 90,
    },
    rowContainer: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: 8,
    },
    phoneInputContainer: {
      flex: 1,
    },
  });
