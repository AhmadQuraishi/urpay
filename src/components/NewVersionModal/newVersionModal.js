// @flow

import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {Image, View} from 'react-native';
import Text from '../Text';
import {useTranslation} from 'react-i18next';
import Icon from '../Icons';
import Button from '../ButtonV2';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  open(): void,
  withButton?: boolean,
  title?: String,
  description?: string,
  iconName?: string,
  imageUrl?: string,
};

export const NewVersionModal = (props: Props): React.Node => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const {withButton = true, title, description, iconName, imageUrl} = props;

  return (
    <View
      {...getTestId('View.eb7b2ff7-b767-4289-b5e4-e58b0a74a5a1')}
      style={{
        width: '100%',
        height: '100%',
        position: 'absolute',
        top: 0,
        left: 0,
        zIndex: 9999,
        backgroundColor: AppStylesV2.background_light,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 30,
      }}>
      <View
        {...getTestId('View.ed0b4fc2-27eb-4d6a-8de7-7bda4a657e9d')}
        style={{
          width: '100%',
          height: '85%',
          justifyContent: 'space-between',
        }}>
        <View
          {...getTestId('View.ab62e8f4-e9b5-435a-9da9-4aa7ed47ccad')}
          style={{
            justifyContent: 'center',
            flex: 0.5,
          }}>
          <View
            {...getTestId('View.3e456cc9-c573-45f5-91c6-e6acf0f1eafd')}
            style={{height: 210, width: '100%'}}>
            {imageUrl ? (
              <Image
                source={imageUrl}
                style={{
                  width: '100%',
                  height: '100%',
                }}
                resizeMode="contain"
              />
            ) : (
              <Icon
                {...getTestId('Icon.8baca212-d747-421b-af93-4ac945a5cc78')}
                name={iconName ? iconName : 'ForceUpdate'}
                height={'100%'}
                width={'100%'}
              />
            )}
          </View>
        </View>
        <View
          {...getTestId('View.0009d8c0-a467-4f00-a6db-f232346155fd')}
          style={{
            justifyContent: 'space-between',
            flex: 0.5,
          }}>
          <View
            {...getTestId('View.f444a680-8e1e-4917-b8ec-c59947e5fa55')}
            style={{marginTop: 20}}>
            <Text
              {...getTestId('Text.4da7b891-4d2f-4e49-9dfe-bc4cf132fbc5')}
              color={AppStylesV2.content_heading}
              align={'center'}
              size={15}>
              {t(title ? title : 'general.forceUpdateTitle')}
            </Text>
            <Text
              {...getTestId('Text.a5beb61d-4166-41d9-acd4-502b7e7025cb')}
              color={AppStylesV2.content_paragraph}
              align={'center'}
              size={7}
              style={{marginTop: 20}}>
              {t(description ? description : 'general.forceUpdateDesc')}
            </Text>
          </View>
          {withButton ? (
            <Button
              label={t('general.update')}
              disabled={false}
              action={() => props.open()}
              type={'primary'}
              style={{marginTop: 20}}
            />
          ) : null}
        </View>
      </View>
    </View>
  );
};
