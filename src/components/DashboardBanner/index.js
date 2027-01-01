// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View} from 'react-native';
import {useTranslation} from 'react-i18next';

import {PageSpace} from '../PageSpace/pageSpace';
import Text from '../TextV2';
import Icon from '../IconsV2';
import Button from '../ButtonV2';
import {style} from './style';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import {t} from 'i18next';

type Props = {
  onUpdatePress?: () => void | Promise<void>,
  buttonLabel?: string,
  text?: string,
  addSpace?: boolean,
  iconName?: string,
  iconFill?: string,
  hideButton?: boolean,
  leftIconName?: string,
  hideButtonIcon?: boolean,
};

export const DashboardBanner = (props: Props) => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);

  return (
    <>
      {props?.addSpace ? (
        <React.Fragment>
          <PageSpace
            {...getTestId('PageSpace.08a55dc9-3fe5-4131-be69-8a837b98065f')}
          />
          <PageSpace
            {...getTestId('PageSpace.64e4c727-236b-4bd1-b7eb-19c4656d2f64')}
          />
        </React.Fragment>
      ) : null}
      <View
        {...getTestId('View.f06bfa4d-a8d2-4408-b45c-d43d59efaddb')}
        style={styles.container}>
        <Icon
          {...getTestId('Icon.8a2b0c8a-ee1c-4842-b28a-337771a13c14')}
          name={props.leftIconName || 'CircleInfo'}
          width={20}
          height={20}
          fill={AppStylesV2.content_negative}
        />

        <Text
          {...getTestId('Text.5120892b-003f-4234-8731-d72c2e517722')}
          style={styles.text}
          size="13"
          weight="regular"
          color={AppStylesV2.content_negative}>
          {props.text}
        </Text>
        {props?.hideButton ? null : (
          <Button
            label={props.buttonLabel || t('dashboard.clickHere')}
            action={props.onUpdatePress}
            style={styles.button}
            cornerRadius={8}
            icon={!props?.hideButtonIcon && (props.iconName || 'RotateRight')}
            iconFill={props.iconFill}
            type="primary"
          />
        )}
      </View>
    </>
  );
};
