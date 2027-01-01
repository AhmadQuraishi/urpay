//@flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useNavigation} from '@react-navigation/core';

import {AppHeader} from 'src/components/AppHeaderV2';
import type {AppHeaderProps} from 'src/components/AppHeaderV2';
import {useTheme} from 'src/Theme/useTheme';

type AppHeaderT = Pick<AppHeaderProps, 'leftIcon' | 'rightIcon' | 'headerText'>;

export type HeaderProps = {
  ...AppHeaderT,
  onBackPress?: () => any,
  onCrossPress?: () => any,
  withHeaderLeftIcon?: boolean,
  withHeaderRightIcon?: boolean,
  bgColor?: any,
};

const Header = (props: HeaderProps): React.Node => {
  const {AppStylesV2} = useTheme();
  const {
    withHeaderRightIcon,
    headerText,
    withHeaderLeftIcon,
    rightIcon,
    leftIcon,
    bgColor,
  } = props;
  const navigation = useNavigation();

  const onCrossPress = () => {
    if (typeof props.onCrossPress === 'function') {
      props.onCrossPress();
    } else {
      navigation.popToTop();
      navigation.goBack();
    }
  };

  const onBackPress = () => {
    if (typeof props.onBackPress === 'function') {
      props?.onBackPress();
    } else {
      navigation.goBack();
    }
  };

  const headerRightIcon = withHeaderRightIcon
    ? [{icon: 'CrossV4', action: onCrossPress}]
    : rightIcon;

  const headerLeftIcon = withHeaderLeftIcon
    ? {icon: 'ArrowLeft', action: onBackPress}
    : leftIcon;

  return (
    <AppHeader
      {...getTestId('AppHeaderProps,.35044cad-db74-4fc2-b708-05128c1fe5de')}
      headerText={headerText}
      leftIcon={headerLeftIcon}
      rightIcon={headerRightIcon}
      bgColor={bgColor || AppStylesV2.background_default}
    />
  );
};

export default Header;
