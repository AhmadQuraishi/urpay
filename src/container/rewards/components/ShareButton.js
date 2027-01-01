// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useTranslation} from 'react-i18next';
import ButtonV2 from '../../../components/ButtonV2';
import {View} from 'react-native';

type Props = {
  onShare?: () => void,
  title?: string,
  link?: string,
};

export const ShareButton = (props: Props): React.Node => {
  const {t} = useTranslation();

  return (
    <View style={{marginVertical: 24, width: '100%'}}>
      <ButtonV2
        {...getTestId('ButtonV2.0cc1d828-8548-42fa-aac1-7d1eab663098')}
        label={props.title || t('ShareLink.Button')}
        action={props?.onShare}
        disabled={!props?.link}
        size={'large'}
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          marginTop: 24,
        }}
      />
    </View>
  );
};
