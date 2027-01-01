// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import Card from '../../components/Card';
import Text from '../../components/Text';
import Button from '../../components/ButtonV2';
import {useNavigation} from '@react-navigation/core';
import {useTranslation} from 'react-i18next';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  complete: () => void,
};
export const NationalAddressCompletionAlert = (props: Props): React.Node => {
  const {AppStylesV2} = useTheme();
  const navigation = useNavigation();
  const {t} = useTranslation();
  const completeAddress = () => {
    props.complete();
  };

  return (
    <Card
      style={{
        marginHorizontal: AppStylesV2.page_padding,
        paddingVertical: 60,
        paddingHorizontal: 40,
        marginVertical: 20,
      }}>
      <Text
        {...getTestId('Text.49a0760e-03d3-42b5-826f-d25ca0de732f')}
        size={10}
        weight={'bold'}
        color={AppStylesV2.content_heading}
        align={'center'}>
        {t('profile.messages.23')}
      </Text>
      <Button
        style={{marginTop: 30}}
        label={t('general.completePage')}
        action={completeAddress}
        type={'primary'}
      />
    </Card>
  );
};
