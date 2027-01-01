// @flow
import React from 'react';
import {TouchableOpacity, View, I18nManager, ViewStyle} from 'react-native';
import Icon from '../IconsV2';
import Text from '../TextV2';
import {Swipeable} from 'react-native-gesture-handler';
import style from './style';
import getTestId from 'urpay/utils/getTestId';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import SwipeableScaleRow from '../SwipeableScaleRow';
import languageUtil from 'urpay/utils/languageUtil';

type Props = {
  onClick: () => void,
  children: any,
  text: string,
  icon: string,
  swipeBothSides?: boolean,
  leftAction?: () => {},
  leftIcon?: string,
  leftText?: string,
  containerStyle?: ViewStyle,
  childStyle?: ViewStyle,
  scalableSwipe?: boolean,
};

const SwipeableContainer = (props: Props): any => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);

  const leftContainer = () => {
    return (
      <TouchableOpacity
        {...getTestId(`left-swipe-item-${props.index || 'main'}`)}
        onPress={props.leftAction}
        style={[styles.main, styles.swipeLeft]}>
        <Icon
          name={props.leftIcon}
          width={20}
          height={20}
          fill={AppStylesV2.content_inverted}
        />
        <Text
          style={styles.remove}
          color={AppStylesV2.content_inverted}
          size={'12'}>
          {props.leftText}
        </Text>
      </TouchableOpacity>
    );
  };

  const rightContainer = () => {
    return (
      <TouchableOpacity
        {...getTestId(`swipe-item-${props.index || 'main'}`)}
        onPress={props.onClick}
        style={[styles.main, styles.swipeRight]}>
        <Icon
          name={props.icon}
          width={20}
          height={20}
          fill={AppStylesV2.content_inverted}
        />
        <Text
          style={styles.remove}
          color={AppStylesV2.content_inverted}
          size={'12'}>
          {props.text}
        </Text>
      </TouchableOpacity>
    );
  };
  const leftActionEng = () => {
    if (props.swipeBothSides) {
      return leftContainer();
    } else {
      return null;
    }
  };

  const rightActionEng = () => {
    return rightContainer();
  };

  const leftActionArabic = () => {
    return rightContainer();
  };

  const rightActionArabic = () => {
    if (props.swipeBothSides) {
      return leftContainer();
    } else {
      return null;
    }
  };
  const renderContainer = (
    <View
      style={[
        {
          width: '100%',
          borderRadius: AppStylesV2.border_radius,
          padding: 0,
          backgroundColor: AppStylesV2.background_light,
          ...AppStylesV2.shadow(),
          overflow: 'hidden',
        },
        props.childStyle,
      ]}>
      {props.children}
    </View>
  );
  if (props?.scalableSwipe) {
    return (
      <SwipeableScaleRow
        leftComponent={leftContainer}
        containerColor={AppStylesV2.primary}>
        {renderContainer}
      </SwipeableScaleRow>
    );
  }
  return (
    <Swipeable
      containerStyle={[
        {
          backgroundColor: AppStylesV2.primary,
          borderRadius: 20,
          padding: 0,
        },
        props.containerStyle,
      ]}
      renderLeftActions={
        languageUtil.isRTL() ? leftActionArabic : leftActionEng
      }
      renderRightActions={
        languageUtil.isRTL() ? rightActionArabic : rightActionEng
      }>
      {renderContainer}
    </Swipeable>
  );
};

SwipeableContainer.defualtProps = {
  swipeBothSides: false,
};
export default SwipeableContainer;
