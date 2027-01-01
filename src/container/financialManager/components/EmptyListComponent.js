import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {StyleSheet, View} from 'react-native';
import Text from '../../../components/TextV2';
import Icon from '../../../components/IconsV2';
import {TitleProps} from './SectionHeader';
import { useStyle } from 'src/Theme/useStyle';

type Props = {
  icon?: iconProps,
  style?: *,
  title?: string,
  subTitle?: string,
  titleProps: TitleProps,
  subTitleProps: TitleProps,
  withShadow?: boolean,
  shadowStyle?: *,
};

type iconProps = {
  name: string,
  width?: number,
  height?: number,
  fill?: string,
  style?: *,
};

const EmptyListComponent = React.memo((props: Props) => {
  const {
    icon,
    title,
    subTitle,
    style,
    shadowStyle,
    titleProps,
    subTitleProps,
    withShadow,
  } = props;

  const styles = useStyle(pageStyle)
  
  return (
    <View
      {...getTestId('View.fa2f343d-b964-4932-abf1-6dfbe5117a45')}
      style={[styles.container, style]}>
      <View
        {...getTestId('View.c5e9bb52-1ad3-4532-8976-01b2b2ffac04')}
        style={[withShadow && styles.shadowBG, shadowStyle]}>
        <Icon
          {...getTestId('Icon.1529915f-1c8a-4e10-a3ae-e3752a56ac0f')}
          {...icon} style={[styles.iconStyle, icon?.style]}
        />
      </View>
      <Text
        {...getTestId('Text.8bbd3871-323b-459a-82ce-a803253276f0')}
        {...titleProps}
      >
        {title}
      </Text>
      <Text
        {...getTestId('Text.f83065ea-aa98-4946-8a8e-fa48c90f364d')}
        align={'center'} {...subTitleProps}>
        {subTitle}
      </Text>
    </View>
  );
});

export default EmptyListComponent;

const pageStyle = AppStylesV2 =>  StyleSheet.create({
  container: {
    alignSelf: 'stretch',
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconStyle: {
    marginBottom: 24,
  },
  titleStyle: {
    marginBottom: 8,
  },
  subTitleStyle: {},
  shadowBG: {
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 100,
    backgroundColor: AppStylesV2.background_gray_10,
  },
});
