
import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import { View } from 'react-native';
import styles from './style';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';
import IconsV2 from '../IconsV2';
import TextV2 from '../TextV2';

type Props = {
  icon: string,
  label: string,
  action?: () => void,
  iconSize?: number,
  style?: any,
  circleViewStyle?: any,
  color?: string,
};

const CircleIcon = (props: Props) => { // Must be removed !!
  const { AppStylesV2 } = useTheme()
  const style = useStyle(styles)
  return (
    <View
      {...getTestId('View.b616423d-bbda-444b-87c3-748d035ba201.' + props.index)}
      style={[style.mainContainer, props.style]}>
      <View

        {...getTestId('View.5149f1e6-c65a-4843-ac41-a8f4cd26bcb3.' + props.index)}
        style={
          props.circleViewStyle ? props.circleViewStyle : style.circleView
        }>
        <IconsV2

          {...getTestId('Icon.6d0611cd-048e-4e01-8e39-d7a8da4ad9bb.' + props.index)}
          name={props.icon}
          fill={props.color ? props.color : AppStylesV2.content_action}
          width={props.iconSize || 19}
          height={props.iconSize || 18}
        />
      </View>
      <TextV2

        {...getTestId('Text.8634d2a3-7dae-4bd2-8e25-01fcc2446b90.' + props.index)}
        size={12}
        align={'center'}
        color={props.color ? props.color : AppStylesV2.content_paragraph}
        style={style.label}>
        {props.label}
      </TextV2>
    </View>
  );
};

export default CircleIcon;
