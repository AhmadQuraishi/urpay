// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View, TouchableOpacity} from 'react-native';
import {useTranslation} from 'react-i18next';

import Text from '../../../components/Text';
import Icon from '../../../components/IconsV2';
import styles from '../style';
import {ActivityIndicator} from 'src/components/ActivityIndicator';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  link: string | null,
  copyLink?: () => void,
  label?: string,
};

export const LinkField = (props: Props): React.Node => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const {t} = useTranslation();

  return (
    <View
      {...getTestId('View.4794768d-9381-41fc-910b-9bf104f72271')}
      style={{
        flexDirection: 'row',
        alignItems: 'center',
      }}>
      <View
        {...getTestId('View.7eb24d62-89a7-45b8-b1b7-6bb342823e21')}
        style={style.linkContainer}>
        <TouchableOpacity
          {...getTestId(
            'TouchableOpacity.edca64ee-9165-4c6b-9545-b2429016768b'
          )}
          style={{
            alignItems: 'center',
            justifyContent: 'space-between',
            flexDirection: 'row',
          }}
          disabled={!props?.link}
          onPress={props?.copyLink}>
          <View
            {...getTestId('View.0f274bfc-c6e8-4ecf-9cc0-f9326fabaf8a')}
            style={{marginTop: 10}}>
            <Text
              {...getTestId('Text.addf73f5-b349-4eee-bac7-9dcaa8b078f2')}
              size={3}
              weight={'regular'}
              style={{marginBottom: 6}}
              color={AppStylesV2.content_paragraph}>
              {props?.label || t('Referral.AdultRef.Label5')}
            </Text>

            {props?.link ? (
              <Text
                {...getTestId('Text.e3abb3ac-52f2-416b-897c-3ee23bebb9ab')}
                color={AppStylesV2.content_heading}
                size={4}
                numberOfLines={1}>
                {props.link}
              </Text>
            ) : (
              <ActivityIndicator
                {...getTestId(
                  'ActivityIndicator.5e84985a-5634-4581-a555-693bf346bd23'
                )}
              />
            )}
          </View>
          <Icon
            {...getTestId('Icon.4a399e14-3b8b-41bf-96d0-9989119ba148')}
            name={'Copy'}
            width={20}
            height={20}
            fill={AppStylesV2.border_action}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};
