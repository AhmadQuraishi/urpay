// @flow
import * as React from 'react';
import {Image, View} from 'react-native';
import Icon from '../../Icons';
import styles from '../style';
import CountriesISO from 'country-iso-2-to-3';
import Flag from '../../Flag';
import Images from 'src/components/images';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

export type secondaryIconType = {
  type: 'img' | 'icon' | 'flag',
  bgColor: string,
  name: string,
  color: string,
  borderColor: string,
  height?: number,
  width?: number,
  size?: number,
  withBorder?: boolean,
  isLocalImg?: boolean,
  resizeMode?: string,
  imgStyle?: any,
};

export const Avatar_SecondaryIcon = ({size = 42, withBorder = true, ...props}: secondaryIconType): * => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const getPositionBasedOnSize = (size) => {
    switch (size) {
      case 42:
        return 24;
      case 56:
        return 35;
      case 88:
        return 58;
      default:
        return 24;
    }
  };

  const getImgComp = () => {
    if (props.isLocalImg) {
      return (
        <Images
          name={props.name}
          style={{
            width: '100%',
            height: '100%',
            borderRadius: size,
          }}
          resizeMode={'contain'}
        />
      );
    } else
      return (
        <Image
          source={
            typeof props.name === 'string' ? {uri: props.name} : props.name
          }
          style={[
            {
              width: '100%',
              height: '100%',
              borderRadius: size,
            },
            props?.imgStyle,
          ]}
          resizeMode={
            props?.resizeMode ?? typeof props?.name === 'string'
              ? 'cover'
              : 'contain'
          }
        />
      );
  };
  return (
    <View
      style={[
        style.secondaryIcon,
        {
          left: getPositionBasedOnSize(size),
          top: getPositionBasedOnSize(size),
          borderColor: props.borderColor,
          borderRadius: size,
          borderWidth: withBorder ? 2 : 0,
          backgroundColor: props.bgColor ?? AppStylesV2.primary,
          width: size > 60 ? 26 : 20,
          height: size > 60 ? 26 : 20,
        },
      ]}>
      {props.type === 'img' ? (
        getImgComp()
      ) : props.type === 'flag' ? (
        <Flag countryIsoCode={`${props.name}`} size={props.height ?? 16} />
      ) : (
        <Icon
          name={props.name}
          height={props.height ?? 10}
          width={props.width ?? 10}
          fill={props.color ?? AppStylesV2.content_inverted}
        />
      )}
    </View>
  );
};
