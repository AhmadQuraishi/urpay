// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View, TouchableOpacity, Image} from 'react-native';
import styles from './style';
import Icon from '../Icons';
import Text from '../Text';
import {useTranslation} from 'react-i18next';
import {Util} from 'urpay/utils';
import LottieView from '../LottieView';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

type Props = {
  img?: string,
  mainContainerStyle?: any,
  showName?: boolean,
  profileName: string | null,
  profileNamePosition: 'bottom' | 'right',
  imgSize?: number,
  imgBgColor?: any,
  profileNameTextStyle?: any,
  onClick: () => void,
  withEdit: boolean,
};
export const ProfilePicture = ({imgSize = 60, showName = true, profileNamePosition = 'bottom', ...props}: Props): any => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const {t} = useTranslation();

  return (
    <TouchableOpacity
      {...getTestId('TouchableOpacity.3943f007-3e57-40f2-bef5-b37ba2c084a3')}
      style={[
        style.mainContainer,
        profileNamePosition === 'right'
          ? style.mainContainerRowView
          : null,
        props.mainContainerStyle,
      ]}
      onPress={props.onClick}>
      {props.img ? (
        <Image
          {...getTestId('Image.610543b1-24c9-4875-9f2f-93611a34324b')}
          source={{uri: props.img}}
          style={[
            {
              backgroundColor:
                props.imgBgColor ||
                `rgba(${Util.Functions.HexToRgb(AppStylesV2.background_light)},0.5)`,
              width: imgSize,
              height: imgSize,
              borderRadius: imgSize / 2,
            },
          ]}
        />
      ) : (
        <View
          {...getTestId('View.6c9f7b64-6d2c-46fe-a4cc-a495d2208d0e')}
          style={[
            {
              backgroundColor:
                props.imgBgColor ||
                `rgba(${Util.Functions.HexToRgb(AppStylesV2.background_light)},0.5)`,
              width: imgSize,
              height: imgSize,
              borderRadius: imgSize / 2,
            },
          ]}>
          <LottieView
            {...getTestId('LottieView.d0ba4752-70ed-43ee-8882-5ac930fe56fb')}
            name={'Animation_Profile'}
          />
        </View>
      )}

      {showName && (
        <Text
          {...getTestId('Text.5ad99e7b-7eab-43d9-81ff-9291dbe8c472')}
          size={2}
          numberOfLines={1}
          style={[
            style.userName,
            profileNamePosition === 'right'
              ? style.userNameRowView
              : null,
            props.profileNameTextStyle,
          ]}>
          {props.profileName ? props.profileName : t('general.helloThere')}
        </Text>
      )}
      {props.withEdit && (
        <View
          {...getTestId('View.ec80ede9-3983-472b-9ef3-8f941b5ac305')}
          style={style.editCircle}>
          <Icon
            {...getTestId('Icon.f4a284b1-4621-45e2-a836-78352c8e0ecd')}
            name={'Dashboard'}
            width={20}
            height={20}
            fill={AppStylesV2.content_secondary}
          />
        </View>
      )}
    </TouchableOpacity>
  );
};
