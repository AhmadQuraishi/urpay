// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View} from 'react-native';
import {useTranslation} from 'react-i18next';
import Button from '../ButtonV2';
import {useTheme} from 'src/Theme/useTheme';
import TextV2 from '../TextV2';
import IconsV2 from '../IconsV2';

type Props = {
  amount: string,
  message?: string,
  isModal?: boolean,
};
export const SuccessfulTopUp = ({isModal = true, ...props}: Props) => {
  const {t} = useTranslation();
  const {AppStylesV2} = useTheme();
  return (
    <View
      {...getTestId('View.6c0ee3e3-5b32-4dbf-b1fa-260b05938679')}
      style={
        isModal === true
          ? {
              width: '100%',
              alignItems: 'center',
              height: AppStylesV2.modalHeight * 0.81,
              justifyContent: 'space-between',
            }
          : {
              marginTop: 50,
              justifyContent: 'space-between',
              alignItems: 'center',
              height: '85%',
            }
      }>
      <View
        {...getTestId('View.2d620430-6052-483a-81e0-6e97283bb0c3')}
        style={{
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          paddingTop: 50,
        }}>
        <IconsV2
          {...getTestId('Icon.09d224f5-89e0-41eb-ae95-52a13e001b9e')}
          name={'Tick1'}
          width={110}
          height={110}
          style={{marginBottom: 30}}
        />
        <TextV2
          {...getTestId('Text.87aaf4cd-4f30-48fc-a8c7-30c08fde5e20')}
          weight={'bold'}
          size={18}
          align={'center'}>
          {`${t('general.sar')} ${props.amount}`}
        </TextV2>
        <TextV2
          {...getTestId('Text.3cbabe30-1a9e-420e-b9c9-f62204bdb504')}
          color={AppStylesV2.content_paragraph}
          size={7.5}
          align={'center'}
          numberOfLines={2}>
          {props.message || t('topUp.messages.22')}
        </TextV2>
      </View>
      <Button
        label={t('general.done')}
        action={props.close}
        type={'primary'}
        style={{width: '80%'}}
      />
      {props.children}
    </View>
  );
};