// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import { View } from 'react-native';
import Text from '../TextV2';
import Icon from '../IconsV2';
import { PageSpace } from '../PageSpace/pageSpace';
import { Util } from 'urpay/utils';
import styles from './style';
import type {
  TextStyle,
  ViewStyle,
} from 'react-native/Libraries/StyleSheet/StyleSheet';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';

export type EmptyViewProps = {
  title: string,
  description: string,
  icon: {
    name: string,
    withBackground?: boolean,
    iconSize?: number,
    fill?: string,
    styles?: any,
  },
  containerStyle?: ViewStyle,
  titleStyle?: TextStyle,
  descriptionStyle?: TextStyle,
};

export const EmptyView = (props: EmptyViewProps): * => {
  const style = useStyle(styles);
  const { AppStylesV2 } = useTheme();

  const { height, width } = Util.Functions.GetDeviceDimensions();

  return (
    <View
      {...getTestId('View.eecbe5ea-70e3-434b-896b-b3f9ff1f3e67')}
      style={[style.mainContainer, props.containerStyle]}
    >
      <PageSpace
        {...getTestId('PageSpace.26476404-9bfe-471f-adbf-b9e68fea30f8')}
      />
      <View
        {...getTestId('View.c39c75fe-982b-4214-8d4a-c8da6a76b024')}
        style={
          props.icon?.withBackground
            ? [
                style.iconViewCircle,
                {
                  width: (props.icon?.iconSize ?? width * 0.3) * 2,
                  height: (props.icon?.iconSize ?? width * 0.3) * 2,
                },
              ]
            : props.icon?.styles
        }
      >
        <Icon
          {...getTestId('Icon.51278518-1128-4ee7-8a5c-5245248ca9fb')}
          name={props.icon?.name}
          width={props.icon?.iconSize ?? width * 0.3}
          height={props.icon?.iconSize ?? width * 0.3}
          fill={
            props.icon?.fill ? props.icon?.fill : AppStylesV2.content_paragraph
          }
          stroke={props.icon?.stroke}
        />
      </View>
      <PageSpace
        size={24}
        {...getTestId('PageSpace.efded24e-93e4-45ce-8015-1b58e7cc26c4')}
      />
      <Text
        {...getTestId('Text.1fbf1702-3e9d-4610-992e-6b17ff2028db')}
        size={'24'}
        align={'center'}
        style={[{ marginBottom: 8 }, props.titleStyle]}
        color={AppStylesV2.content_paragraph}
      >
        {props.title}
      </Text>
      <Text
        {...getTestId('Text.b6ebab44-99b8-4e5a-b5eb-d1a4aea5054f')}
        size={'14'}
        weight={'light'}
        align={'center'}
        style={[{ marginBottom: 10 }, props.descriptionStyle]}
        color={AppStylesV2.content_paragraph}
      >
        {props?.description}
      </Text>
    </View>
  );
};
