// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useCallback} from 'react';
import {useTranslation} from 'react-i18next';
import {StyleSheet, TouchableOpacity, View} from 'react-native';

import {CheckBoxV2} from 'src/components/CheckboxV2';
import Text from 'src/components/TextV2';

import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  isChecked: boolean,
  onPressLink?: () => any,
  onPressCheckbox?: (boolean) => any,
};

export const TermsConfirmation = (props: Props): React.Node => {
  const {t} = useTranslation();
  const styles = useStyle(style);
  const {AppStylesV2} = useTheme();

  const onPressLink = useCallback(() => {
    if (typeof props.onPressLink === 'function') {
      props.onPressLink();
    }
  }, [props.onPressLink]);

  const onPressCheckbox = useCallback(() => {
    if (typeof props.onPressCheckbox === 'function') {
      props.onPressCheckbox(!props.isChecked);
    }
  }, [props.onPressCheckbox, props.isChecked]);

  return (
    <View {...getTestId('View.NjdhMjZhMGEtMTkw')} style={styles.termsContainer}>
      <CheckBoxV2
        {...getTestId('CheckBoxV2.YjNiNTIxNWMtYzE1')}
        isActive={props.isChecked}
        onClick={onPressCheckbox}
      />
      <Text
        {...getTestId('Text.YzAzM2RmZmUtMDYw')}
        style={{marginHorizontal:4,marginStart:8}}
        size="14"
        color={AppStylesV2.content_heading}>
        {t('Accept.TNC')}
      </Text>
      <TouchableOpacity
        {...getTestId('TouchableOpacity.NWM1NWRmNmMtYWRi')}
        onPress={onPressLink}>
        <Text
          {...getTestId('Text.MWJiYzY3ZTktOWIz')}
          size="14"
          color={AppStylesV2.content_action}>
          {t('TNC.Button2')}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const style = () =>
  StyleSheet.create({
    termsContainer: {
      flexDirection: 'row',
      marginVertical: 16,
      alignSelf:'flex-start',
    },
  });

export default TermsConfirmation;
