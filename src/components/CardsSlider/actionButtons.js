// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View} from 'react-native';
import {useSelector} from 'react-redux';
import {PrivateRoutes} from '../../routes/RoutesList';
import {useNavigation} from '@react-navigation/core';
import {useTranslation} from 'react-i18next';

import {Util} from 'urpay/utils';
import {
  getUserConsumerStatus,
  getUserWallets,
} from 'urpay/redux/redux.selectors';
import IconsV2 from '../IconsV2';
import Card from '../CardV2';
import Text from '../TextV2/TextV2';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  iconName: string,
  iconSize: string,
  text1: string,
  text2: string,
  withRightPadding: boolean,
  onPress(): void,
  disabled?: boolean,
  isDisabled: boolean,
};

export const Action_Buttons = (props: Props) => {
  const {AppStylesV2} = useTheme();
  const navigation = useNavigation();
  const userWallets = useSelector(getUserWallets);
  const consumerStatus = useSelector(getUserConsumerStatus);

  const {t} = useTranslation();
  const {width} = React.useRef(Util.Functions.GetDeviceDimensions()).current;
  const [isOpen, setIsOpen] = React.useState(false);

  const sendMoney = () => {
    navigation.navigate(PrivateRoutes.TRANSFERS.SEND_MONEY_URPAY);
    return;
  };

  const onClose = () => {
    setIsOpen(false);
  };

  const tierValidator = (action) => {
    if (userWallets[0].tier === Util.Constants.TIERS_LIST.A) {
      navigation.navigate(PrivateRoutes.DASHBOARD.VERIFICATIONS_LIST);
      return;
    }
    action?.();
  };

  const checkTiers = () => {
    tierValidator(() => {
      if (consumerStatus !== Util.Constants.USER_STATUS.ACTIVE) {
        navigation.navigate(PrivateRoutes.DASHBOARD.MultiStepVerifications);
        return;
      }
      if (typeof props.onPress === 'function') {
        props.onPress?.();
      } else {
        sendMoney();
      }
    });
  };

  return (
    <Card
      index={props.index}
      style={[
        {
          flex: 1,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 18,
          overflow: 'hidden',
        },
        props.withRightPadding ? {paddingRight: 40} : {},
      ]}
      isDisabled={props.disabled}
      onPress={checkTiers}>
      <IconsV2
        {...getTestId('Icon.1260c12b-87a7-4586-8d84-7ae76e42669a')}
        name={props.iconName}
        width={props.iconSize ? props.iconSize : 30}
        height={props.iconSize ? props.iconSize : 30}
        fill="transparent"
      />
      <View
        {...getTestId('View.49f8f9c3-7ec5-4fb9-adc2-c7e944f57e7b')}
        style={{
          marginLeft: 8,
        }}>
        <Text
          {...getTestId('Text.1fbb5ed5-1b5e-4684-8f26-5d9d7b5340b5')}
          size={5}
          weight={'light'}
          align={'left'}
          color={AppStylesV2.content_heading}>
          {props.text1}
        </Text>
        {props.text2 && (
          <Text
            {...getTestId('Text.35831809-4b7b-4ebf-b204-d2eedc358a8f')}
            size={5}
            weight={'light'}
            align={'left'}
            color={AppStylesV2.content_body}>
            {props.text2}
          </Text>
        )}
      </View>
    </Card>
  );
};
