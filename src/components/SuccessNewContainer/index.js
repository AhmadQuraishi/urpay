// @flow
import * as React from 'react';
import {View} from 'react-native';
import Text from '../TextV2';
import IconV1 from '../Icons';
import IconV2 from '../IconsV2';
import type {TextStyle} from 'react-native/Libraries/StyleSheet/StyleSheet';
import LottieView from '../LottieView';
import getTestId from 'urpay/utils/getTestId';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  iconName: string,
  iconSize: {width: number, height: number},
  iconFill?: string,
  message: string,
  title?: string,
  style?: any,
  date?: string,
  messageStyle?: TextStyle,
  titleStyle?: TextStyle,
  iconStyle?: any,
  useV2Icon?: boolean,
  children?: React.Node,
  hideIcon?: boolean,
  isLottie?: boolean,
};

export const SuccessNewContainer = ({iconName = 'SuccessCheckNew', iconSize = {width: 100, height: 100}, messageStyle = {}, ...props}: Props): React.Node => {
  const {AppStylesV2} = useTheme();

  const renderIcon = () => {
    const Icon = props?.useV2Icon ? IconV2 : IconV1;

    if (props?.hideIcon) {
      return null;
    }

    if (props.isLottie) {
      return (
        <View style={iconSize}>
          <LottieView
            name={iconName}
            fill={props.iconFill || 'transparent'}
            height={iconSize.height}
            width={iconSize.width}
          />
        </View>
      );
    }

    return (
      <Icon
        name={iconName}
        height={iconSize.height}
        width={iconSize.width}
        style={[{marginBottom: 20}, props.iconStyle]}
        fill={props.iconFill || 'transparent'}
      />
    );
  };

  return (
    <View
      style={[
        {
          paddingHorizontal: 20,
          justifyContent: 'center',
          alignItems: 'center',
          //marginVertical: 50,
        },
      ]}>
      {renderIcon()}
      <View
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          paddingVertical: 15,
        }}>
        {React.isValidElement(props.title) ? (
          props.title
        ) : (
          <Text
            {...getTestId('total-transfer')}
            size={32}
            weight={'bold'}
            color={AppStylesV2.content_body}
            style={[{marginBottom: 15, textAlign: 'center'}, props.titleStyle]}>
            {props.title}
          </Text>
        )}
        <Text
          {...getTestId('total-transfer-message')}
          size={16}
          weight={'regular'}
          color={AppStylesV2.content_body}
          style={[{textAlign: 'center'}, messageStyle]}>
          {props.message}
        </Text>
      </View>
      {/* {props.children} */}
    </View>
  );
};
