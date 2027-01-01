// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View} from 'react-native';
import Text from '../Text';
import i18n from '../../i18next/i18n';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  size?: number,
  emptyMsg?: string,
};
export const EmptyView = ({emptyMsg = i18n.t('general.messages.35'), ...props}: Props) => {
  const {AppStylesV2} = useTheme();
  return (
    <View
      {...getTestId('View.f6b8a6db-4122-4c5a-a990-ece3d759a7f7')}
      style={{
        alignItems: 'center',
        justifyContent: 'center',
      }}>
      {!!emptyMsg && (
        <Text
          {...getTestId('Text.5a18f458-4158-42b6-8add-e9a627cec2aa')}
          size={7}
          color={AppStylesV2.content_paragraph}
          style={{textAlign: 'center'}}>
          {emptyMsg}
        </Text>
      )}
    </View>
  );
};
