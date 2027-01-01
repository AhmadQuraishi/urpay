// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View} from 'react-native';
import {getUniqueIdSync} from 'react-native-device-info';
import styles from './style';
import {CircleIconView} from '../../components/CircleIconView';
import {Util} from 'urpay/utils';
import Text from '../../components/Text';
import Button from '../../components/ButtonV2';
import {useTranslation} from 'react-i18next';
import Card from '../../components/Card';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  id: string,
  type: 'Android' | 'IOS',
  name: string,
  dateTime: string,
  removeAction: (id: string) => void,
};
export const ManageDevices_Item = (props: Props) => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const {t} = useTranslation();

  const getLogo = () => {
    if (props.type === 'IOS') {
      return 'IOS';
    } else {
      return 'Android';
    }
  };

  return (
    <Card style={{marginVertical: 10}}>
      <View style={style.item}>
        <CircleIconView
          {...getTestId('CircleIconView.aa4e6a36-adcc-4f86-9d20-c55f735335e5')}
          type={'icon'}
          icon={{
            name: props.type === 'IOS' ? 'IOS' : 'Android',
            color: AppStylesV2.content_heading,
            size: 0.9,
          }}
          size={40}
          ratio={0.8}
          ratio2={2}
        />
        <View
          {...getTestId('View.336729f4-9d9f-4926-b331-d83b00cadfbb')}
          style={style.item_name}>
          <Text
            {...getTestId('Text.f2098f1b-be6a-472b-8f7e-3597d0bed9a4')}
            size={5}
            numberOfLines={1}
            weight={'regular'}
            style={{color: AppStylesV2.content_heading}}>
            {props.name}
          </Text>
          <Text
            {...getTestId('Text.70500516-a97f-48de-a54b-38d94a72d312')}
            size={3}
            weight={'light'}
            style={{color: AppStylesV2.content_paragraph}}>
            {Util.Functions.DateTimeFormat(
              new Date(props.dateTime),
              true,
              true
            )}
          </Text>
        </View>
        {getUniqueIdSync() !== props.id && (
          <View
            {...getTestId('View.b5a5ac4e-ce9d-4b85-a1bd-1e560a5df596')}
            style={style.item_leftIconsContainer}>
            <Button
              label={t('profile.remove')}
              action={props.removeAction}
              type={'tertiary'}
              style={style.actionButt}
              fontStyle={style.actionButtLabel}
            />
          </View>
        )}
      </View>
    </Card>
  );
};
