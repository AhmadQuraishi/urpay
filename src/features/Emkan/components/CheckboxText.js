//@flow

import type {Node} from 'react';

import {CheckBoxV2} from '../../../components/CheckboxV2';

import * as React from 'react';
import {StyleSheet, TouchableOpacity, View} from 'react-native';
import Text from '../../../components/TextV2/TextV2';
import {useTranslation} from 'react-i18next';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

type Props = {
  checked: boolean,
  onCheck: () => void,
  onPressText?: () => void,
  isClickable?: boolean,
  label?: string,
};

export const CheckboxText = ({
  checked,
  onCheck,
  onPressText,
  isClickable,
  label,
}: Props): Node => {
  const {t} = useTranslation();
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);

  return (
    <View style={styles.row}>
      <CheckBoxV2
        color={AppStylesV2.content_accent}
        isActive={checked}
        size={20}
        style={styles.checkbox}
        onClick={onCheck}
      />
      <Text align="center" size="14" color={AppStylesV2.content_paragraph}>
        {label || t('TNC.Consent.Hint')}
      </Text>
      {isClickable ? (
        <TouchableOpacity onPress={onPressText}>
          <Text align="center" size="14" color={AppStylesV2.content_accent}>
            {t('Terms&Conditions.Button')}
          </Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    checkbox: {marginHorizontal: 4},
    center: {alignItems: 'center'},
    row: {alignItems: 'center', flexDirection: 'row', gap: 2},
    image: {height: 268, width: 268},
    container: {
      flex: 1,
      backgroundColor: AppStylesV2.light,
    },
    subContainer: {flex: 1},
    headerStyle: {paddingTop: 0, backgroundColor: AppStylesV2.light},
    headerTextStyle: {
      color: AppStylesV2.dark,
      fontWeight: 'normal',
      fontSize: 16,
    },

    bottomContainer: {
      justifyContent: 'flex-end',
      gap: 8,
      width: '100%',
      paddingHorizontal: AppStylesV2.page_padding,
      paddingBottom: AppStylesV2.page_padding,
    },
  });
