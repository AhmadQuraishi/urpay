// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {TouchableOpacity, View, ActivityIndicator} from 'react-native';
import {useTranslation} from 'react-i18next';

import Text from '../../../components/Text';
import Icon from '../../../components/IconsV2';
import styles from '../style';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  referralCode: string | null,
  copyReferralCode?: () => void,
  title?: string,
};

export const ReferralCodeField = (props: Props): React.Node => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const {t} = useTranslation();

  return (
    <View
      {...getTestId('View.4f7d0a0e-dde0-4bc9-8258-a5fe9e22447f')}
      style={style.container}>
      <View
        {...getTestId('View.3a843620-d594-4378-a565-6dc89a713d1a')}
        style={style.linkContainer}>
        <TouchableOpacity
          {...getTestId(
            'TouchableOpacity.fc660036-d789-4411-9c9f-9d90560689d1'
          )}
          style={style.button}
          onPress={props?.copyReferralCode}>
          <View
            {...getTestId('View.cfde37a8-8e55-44aa-b8b8-a443689953ed')}
            style={style.textContainer}>
            <Text
              {...getTestId('Text.02c4c59a-09af-4eca-92c1-4e36f93333ae')}
              size={3}
              weight="regular"
              style={style.titleText}
              color={AppStylesV2.content_paragraph}>
              {props.title || t('Referral.AdultRef.Label4')}
            </Text>

            {props?.referralCode ? (
              <Text
                {...getTestId('Text.ac2391aa-a64b-431f-beb7-ddfc9c70b07c')}
                color={AppStylesV2.content_heading}
                size={4}
                numberOfLines={1}>
                {props.referralCode}
              </Text>
            ) : (
              <ActivityIndicator
                animating
                style={style.loader}
                {...getTestId(
                  'ActivityIndicator.31000a83-f22a-4c4d-91d8-950c5f57f681'
                )}
              />
            )}
          </View>
          <Icon
            {...getTestId('Icon.eeaef06d-eb06-427f-8e39-beff984a3cc0')}
            name="Copy"
            width={20}
            height={20}
            fill={AppStylesV2.border_action}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};
