import React, {useCallback, useMemo} from 'react';
import { I18nManager, StyleProp, ViewStyle} from 'react-native';
import {Swipeable} from 'react-native-gesture-handler';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import IconButton from 'src/v2/components/molecules/iconButton';
import {BUTTON_TYPES} from 'src/v2/components/atoms/button/constants';
import styles from './styles';
import type {SwipeableContainerProps} from './types';
import View from '../../atoms/view';

const SwipeableContainer: React.FC<SwipeableContainerProps> = ({
  children,
  onClick,
  text,
  icon,
  swipeBothSides = false,
  leftAction,
  leftIcon,
  leftText,
  index,
  containerStyle,
  childStyle,
  actionType = BUTTON_TYPES.HEADER_ACTION_ICON,
  leftActionType = BUTTON_TYPES.HEADER_ACTION_ICON,
  actionTextColor,
  leftActionTextColor,
}) => {
  const {AppStylesV2} = useTheme();
  const viewStyle = useStyle(styles);

  const hasRightAction = onClick != null && (icon != null || text != null);
  const hasLeftAction =
    leftAction != null || leftIcon != null || leftText != null;
  const showLeftAction =
    hasLeftAction && (swipeBothSides || !hasRightAction);
  const showRightAction = hasRightAction;

  const rightTextColor = actionTextColor ?? AppStylesV2.content_inverted;
  const leftTextColor = leftActionTextColor ?? AppStylesV2.content_inverted;

  const contentWrapperStyle = useMemo<StyleProp<ViewStyle>>(
    () => [
      viewStyle.contentWrapper,
      {
        width: '100%',
        backgroundColor: AppStylesV2.background_light,
        ...(AppStylesV2.shadow?.() ?? {}),
      },
      childStyle,
      viewStyle.contentWrapperBorder,
    ],
    [
      viewStyle.contentWrapper,
      viewStyle.contentWrapperBorder,
      AppStylesV2.background_light,
      AppStylesV2.shadow,
      childStyle,
    ]
  );

  const renderContent = useMemo(
    () => (
      <View style={contentWrapperStyle}>
        {children}
      </View>
    ),
    [children, contentWrapperStyle]
  );

  const leftActionContent = useCallback(
    () => (
      <View
        style={[viewStyle.actionRow, viewStyle.actionRowLeft]}>
        {(leftIcon != null || leftText != null) && (
          <IconButton
            iconName={leftIcon ?? 'Circle'}
            label={leftText ?? ''}
            onPress={leftAction}
            type={leftActionType}
            textColor={leftTextColor}
            appearance="button_small"
          />
        )}
      </View>
    ),
    [
      leftAction,
      leftIcon,
      leftText,
      index,
      leftActionType,
      leftTextColor,
      viewStyle.actionRow,
      viewStyle.actionRowLeft,
    ]
  );

  const rightActionContent = useCallback(
    () => (
      <View
        style={[viewStyle.actionRow, viewStyle.actionRowRight]}>
        {(icon != null || text != null) && (
          <IconButton
            iconName={icon ?? 'Circle'}
            label={text ?? ''}
            onPress={onClick}
            type={actionType}
            textColor={rightTextColor}
            appearance="button_small"
          />
        )}
      </View>
    ),
    [
      onClick,
      icon,
      text,
      index,
      actionType,
      rightTextColor,
      viewStyle.actionRow,
      viewStyle.actionRowRight,
    ]
  );

  const isRTL = I18nManager.isRTL;
  const renderLeftActions = useCallback((): React.ReactNode => {
    if (isRTL) return showRightAction ? rightActionContent() : null;
    return showLeftAction ? leftActionContent() : null;
  }, [isRTL, showRightAction, showLeftAction, leftActionContent, rightActionContent]);

  const renderRightActions = useCallback((): React.ReactNode => {
    if (isRTL) return showLeftAction ? leftActionContent() : null;
    return showRightAction ? rightActionContent() : null;
  }, [isRTL, showLeftAction, showRightAction, leftActionContent, rightActionContent]);

  const swipeContainerStyle = useMemo<StyleProp<ViewStyle>>(
    () => [viewStyle.swipeContainer, containerStyle],
    [viewStyle.swipeContainer, containerStyle]
  );

  return (
    <Swipeable
      containerStyle={swipeContainerStyle}
      renderLeftActions={renderLeftActions}
      renderRightActions={renderRightActions}>
      {renderContent}
    </Swipeable>
  );
};

export default React.memo(SwipeableContainer);
export type {SwipeableContainerProps} from './types';
