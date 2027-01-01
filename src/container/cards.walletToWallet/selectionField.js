// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View} from 'react-native';
import styles from './style';
import Text from '../../components/Text';
import {Util} from 'urpay/utils';
import Icon from '../../components/Icons';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import Flag from 'src/components/Flag';

type Props = {
  maskedVpan: string,
  label: string,
  countryCode: string,
  currency: string,
  balance: string,
  isWallet: boolean,
  onClick: () => void,
};
export const Cards_WalletToWallet_SelectionField = (props: Props) => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  return (
    <View
      {...getTestId('View.cd471239-e71d-42b9-8787-56d23a1f91ad')}
      style={{flexDirection: 'column'}}>
      <Text
        {...getTestId('Text.1a1f7f3e-5906-47c1-b469-89dec4dfec62')}
        size={5}
        weight={'regular'}
        style={[style.label]}>
        {props.label}
      </Text>
      <View
        {...getTestId('View.3fa7779a-5966-43f5-8820-f7a3add73555')}
        style={style.field}>
        {props.isWallet === null ? (
          <Text
            {...getTestId('Text.6f286971-4400-4fb8-b062-45893f88a254')}
            size={5}
            style={{color: AppStylesV2.content_paragraph}}>
            Please select
          </Text>
        ) : (
          <>
            <View
              {...getTestId('View.2a2350e6-5a32-4f72-9715-aae83a7374cb')}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <Flag
                {...getTestId('Flag.7e37d6d8-502a-4c9b-bb88-c3580b6fc363')}
                size={24}
                countryIsoCode={props.countryCode}
                type={'flat'}
                style={{marginRight: 10}}
              />
              <Text
                {...getTestId('Text.e1189116-1f64-4341-923f-f8b94959c74d')}
                weight={'bold'}
                size={5}
                style={AppStylesV2.content_heading}>
                {props.currency}{' '}
                <Text
                  {...getTestId('Text.22658dc4-1d79-48c3-a4b2-6097e8fcb963')}
                  weight={'light'}
                  size={5}
                  style={[AppStylesV2.content_heading]}>
                  {Util.Functions.MoneyFormat(props.balance)}
                </Text>
              </Text>
            </View>
            <View {...getTestId('View.e393fcae-27b3-4560-87b0-56f5f08a527f')}>
              {props.isWallet === true ? (
                <Icon
                  {...getTestId('Icon.64ad13cb-ba7f-4ce6-b2f3-66ffdbf0dd54')}
                  name={'URPay'}
                  width={30}
                  height={30}
                  fill={AppStylesV2.primary}
                />
              ) : (
                <View
                  {...getTestId('View.83a07c39-7450-4eef-ab26-4ed073928bdb')}
                  style={{flexDirection: 'row', alignItems: 'center'}}>
                  <Text
                    {...getTestId('Text.210406fb-f8ca-4e21-aed7-caaf5ffc3946')}
                    size={3}
                    weight={'light'}
                    style={{marginRight: 3}}>
                    {props.maskedVpan}
                  </Text>
                  <Icon
                    {...getTestId('Icon.4f8a44c8-bff6-4062-b070-89e42d331f12')}
                    name={'Visa'}
                    width={30}
                    height={30}
                    fill={AppStylesV2.primary}
                  />
                </View>
              )}
            </View>
          </>
        )}
      </View>
    </View>
  );
};
