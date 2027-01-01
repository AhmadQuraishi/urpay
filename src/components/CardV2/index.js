import React, {useMemo} from 'react';

import {TouchableOpacity, View} from 'react-native';
import {SquircleView} from 'react-native-figma-squircle';
import {isAndroid} from 'react-native-modalize/lib/utils/devices';

import BlurView from 'src/v2/components/atoms/blurView';
import MaskedView from '@react-native-masked-view/masked-view';

import {Util} from '../../util';
import getTestId from 'src/util/getTestId';

import type {Node} from 'react';
import type {ViewStyle} from 'react-native/Libraries/StyleSheet/StyleSheet';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import styles from './style';

type Props = {
  style?: *,
  onPress?: () => void,
  onLongPress?: () => void,
  setRef?: (ref: any) => void,
  borderRadius?: number,
  withShadow?: boolean,
  backgroundColor?: string,
  blurred?: boolean,
  blurAmount?: number,
  children: Node,
  blurredViewStyle?: ViewStyle,
  squircleParams?: Object,
  topLeftCornerRadius?: number;
  topRightCornerRadius?: number;
  withEdg?: boolean,
  isSelected: boolean
};

const Card = (props: Props) => {

  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);

  const {style: customStyle} = props;

  const borderRadius = props?.borderRadius
    ? props?.borderRadius
    : AppStylesV2.border_radius;

  const setRef = (ref) => {
    if (typeof props.setRef === 'function') {
      props.setRef(ref);
    } else {
      return null;
    }
  };

  const BlurComp = useMemo(() => {
    return props.blurred ? BlurView : '<></>';
  }, [props.blurred]);

  const BlurViewValue = useMemo(() => {
    return isAndroid ? (
      <SquircleView
        {...getTestId(`data-${props.index}`)}
        squircleParams={{
          cornerSmoothing: 1,
          cornerRadius: AppStylesV2.border_radius,
          fillColor: props.fillColor ?? AppStylesV2.solid_color_36,
          ...props.squircleParams,
        }}
        style={[
          {
            width: '100%',
            overflow: 'hidden',
          },
        ]}>
        <BlurComp
          style={[{
            position: 'absolute',
            top: 0,
            left: 0,
            bottom: 0,
            right: 0,
          }, props.blurredViewStyle]}
          blurAmount={props.blurAmount ?? 30}
        />
        <View style={[customStyle, style.mainContainer]}>{props.children}</View>
      </SquircleView>
    ) : (
      <MaskedView
        maskElement={
          <SquircleView
            {...getTestId(`data-${props.index}`)}
            squircleParams={{
              cornerSmoothing: 1,
              cornerRadius: AppStylesV2.border_radius,
              fillColor: props.backgroundColor ?? AppStylesV2.background_default,
              ...props.squircleParams,
            }}
            style={[
              {
                width: '100%',
                height: '100%',
                overflow: 'hidden',
              },
            ]}
          />
        }>
        <BlurComp
          style={[{
            position: 'absolute',
            top: 0,
            left: 0,
            bottom: 0,
            right: 0,
            opacity: 0.1,
          }, props.blurredViewStyle]}
          blurAmount={props.blurAmount ?? 30}
        />
        <View
          style={[customStyle, style.mainContainer, {backgroundColor: AppStylesV2.solid_color_36}]}>{props.children}</View>
      </MaskedView>
    );
  }, []);

  if (props.onPress || props.onLongPress) {
    return (
      <SquircleView
        {...getTestId(`data-${props.index}`)}
        style={[
          props.withShadow ? {...AppStylesV2.shadow()} : null,
          style.mainContainer,
          customStyle,
          props.isSelected && {
            borderColor: AppStylesV2.border_action,
            borderWidth: 2,
            borderRadius: AppStylesV2.border_radius,
          },
        ]}
        squircleParams={{
          cornerSmoothing: 1,
          cornerRadius: borderRadius,
          fillColor: props.backgroundColor || AppStylesV2.background_light,
          ...props.squircleParams,
        }}>
        <TouchableOpacity {...props} ref={setRef} onPress={props.onPress}>
          {props.children}
        </TouchableOpacity>
      </SquircleView>
    );
  } else if (props.blurred) {

    return BlurViewValue;
  } else {
    return (
      <SquircleView
        {...getTestId(`data-${props.index}`)}
        style={[
          style.mainContainer,
          customStyle,
          props.withShadow ? {...AppStylesV2.shadow()} : null,
        ]}
        squircleParams={{
          ...(typeof props?.topLeftCornerRadius === 'number' && {
              topLeftCornerRadius: props.topLeftCornerRadius,
              topRightCornerRadius:props?.topRightCornerRadius
          }),
          cornerSmoothing: 1,
          cornerRadius: borderRadius,
          ...props.squircleParams,
          fillColor: props.backgroundColor || AppStylesV2.background_light,
          topLeftCornerRadius: props.withEdg ? 4 : borderRadius,
        }}>
        {props.children}
      </SquircleView>
    );
  }
};

export default Card;
