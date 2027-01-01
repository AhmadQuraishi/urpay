// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View} from 'react-native';
import styles from './style';
import {useTranslation} from 'react-i18next';
import Button from '../ButtonV2';
import {useStyle} from 'src/Theme/useStyle';
import {PageSpace} from '../PageSpace';

type Props = {
  placeholder?: string,
  dragBgColor?: string,
  bgColor?: string,
  isDisabled?: boolean,
  sliderBg?: string,
  loading: boolean,
  style?: any,
  onConfirm: () => Promise<any>, //reject the promise to return the slider to original position
};

export const ConfirmSlider = (props: Props): * => {
  const {t} = useTranslation();
  const style = useStyle(styles);

  return (
    <View
      {...getTestId('View.bc53614c-2800-4036-8886-0ba47a88a75f')}
      style={{paddingVertical: 5}}>
      <PageSpace />
      <Button
        disabled={props.isDisabled}
        label={props.placeholder || t('general.confirm')}
        action={props.onConfirm}
        type={'primary'}
        loading={props.loading}
        style={[style.submitButton, props.style]}
      />
    </View>
  );
};
