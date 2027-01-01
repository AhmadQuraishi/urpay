import React, { forwardRef, useCallback, useState, useRef, useEffect } from 'react';
import Button, { IButtonProps } from '../../atoms/button';
import {
  StackActions,
  useFocusEffect,
  useNavigation,
} from '@react-navigation/native';
import {
  LayoutChangeEvent,
  StatusBar,
  StatusBarStyle,
  StyleProp,
  View,
  ViewStyle,
} from 'react-native';
import Header from '../../atoms/header';
import SubTitle, { ISubTitleProps } from '../../atoms/subTitle';
import { useStyle } from 'src/Theme/useStyle';
import Text, { LabelTranslationType, Weight } from '../../atoms/text';
import styles from './styles';
import { CLOSE_INDICATORS, HEADER_MODE } from './constants';
import { BUTTON_APPEARANCE, BUTTON_TYPES } from '../../atoms/button/constants';
import Steps, { IStepsProps } from '../../atoms/steps';
import { useTheme } from 'src/Theme/useTheme';
import AppContext from 'urpay/utils/AppContext';
import ConfirmSheet, {
  ConfirmSheetRef,
} from 'src/v2/components/templates/sheets/confirmSheet';
import FadeView from 'src/v2/components/atoms/viewFade'

export type Action = {
  label?: LabelTranslationType;
  iconName?: string;
  iconSize?: number;
  iconColor?: string;
  disabled?: boolean;
  onPress?: () => void | Promise<void>;
  iconFill?: string;
  badgeProps?: Badge;
  type?: IButtonProps['type'];
  iconPosition?: IButtonProps['iconPosition'];
};
type Badge = {
  badge: number;
  backgroundColor?: string;
  textColor?: string;
};

type CloseIndicator = keyof typeof CLOSE_INDICATORS;

export interface IScreenHeaderProps {
  closeIndicator?: CloseIndicator;
  leftComponent?: React.ReactNode;
  middleComponent?: React.ReactNode;
  rightComponent?: React.ReactNode;
  bottomComponent?: React.ReactNode;
  bottomComponentContainerStyle?: StyleProp<ViewStyle>;
  rightActions?: Action[];
  headerLabel?: LabelTranslationType;
  headerColor?: string;
  headerWeight?: Weight;
  subTitleLabel?: LabelTranslationType;
  subTitleProp?: ISubTitleProps;
  onDismiss?: () => void;
  style?: StyleProp<ViewStyle>;
  headerLayout?: (event: LayoutChangeEvent) => void;
  stepsProps?: IStepsProps;
  type?: 'default' | 'action';
  statusBarBackground?: string;
  mode?: typeof HEADER_MODE[keyof typeof HEADER_MODE];
}

const ScreenHeader = forwardRef<View, IScreenHeaderProps>(
  (
    {
      closeIndicator = 'NONE',
      leftComponent,
      middleComponent,
      rightComponent,
      bottomComponent,
      headerLabel,
      headerColor,
      headerWeight,
      rightActions,
      subTitleProp,
      subTitleLabel,
      style,
      bottomComponentContainerStyle,
      headerLayout,
      onDismiss,
      stepsProps,
      type = 'default',
      statusBarBackground,
      mode = HEADER_MODE.DEFAULT,
    },
    ref
  ) => {
    // HOOKS
    const navigation = useNavigation();
    const viewStyle = useStyle(styles);
    const { AppStylesV2 } = useTheme();
    const exitSheetRef = useRef<ConfirmSheetRef>(null);

    // INIT
    const indicator = React.useMemo(
      () => CLOSE_INDICATORS[closeIndicator],
      [closeIndicator]
    );

    // HANDLE BUTTONS LOGIC
    const handleBackIndicator = () => {
      if (onDismiss) {
        onDismiss();
      }
      navigation.goBack();
    };

    const handleCloseIndicator = () => {
      if (indicator === CLOSE_INDICATORS.DISMISS || onDismiss) {
        onDismiss?.();
      } else {
        //clear the current stack and navigate to the root of the stack
        navigation.dispatch(StackActions.popToTop());
        //go to dashboard after pop from the first screen in the stack
        navigation.dispatch(StackActions.popToTop());
      }
    };

    const showAlert = useCallback(() => exitSheetRef.current?.open(), []);
    const hideAlert = useCallback(() => exitSheetRef.current?.close(), []);
    // HIDE/SHOW BUTTONS
    const showBackButton = React.useMemo(
      () =>
        indicator === CLOSE_INDICATORS.BOTH ||
        indicator === CLOSE_INDICATORS.POP,
      [indicator]
    );

    const showCloseButton = React.useMemo(() => {
      if (
        indicator === CLOSE_INDICATORS.NONE ||
        indicator === CLOSE_INDICATORS.CUSTOM
      ) {
        return false;
      }
      const state = navigation.getState() as unknown as {
        routes?: { name?: string }[];
        index?: number;
      };
      const routes = Array.isArray(state?.routes) ? state.routes : [];
      const routesLength = routes.length;
      const isCurrentRouteFound = routes.find(
        (route) => route.name === AppContext.getCurrentRoute()
      );
      const parent = navigation.getParent();
      const isCurrentRouteNested =
        routesLength > 3 && isCurrentRouteFound && !!parent;

      return (
        indicator === CLOSE_INDICATORS.BOTH ||
        indicator === CLOSE_INDICATORS.POP_TO_TOP ||
        indicator === CLOSE_INDICATORS.DISMISS ||
        isCurrentRouteNested
      );
    }, [indicator, navigation]);

    const showActions = React.useMemo(
      () => indicator !== CLOSE_INDICATORS.NONE,
      [indicator]
    );

    const combinedStyle = React.useMemo(() => {
      return [viewStyle.mainContainer, style];
    }, [viewStyle.mainContainer, style]);

    const bottomComponentContainerCombinedStyle = React.useMemo(() => {
      return [viewStyle.bottomComponent, bottomComponentContainerStyle];
    }, [viewStyle.bottomComponent, bottomComponentContainerStyle]);

    const colors = React.useMemo(() => {
      if (type === 'action') {
        return {
          background: AppStylesV2.header_action_background,
          // icon_background: AppStylesV2.header_action_icon_background,
          icon_fill: AppStylesV2.header_action_icon_fill,
          // text: AppStylesV2.header_action_text,
          // title: AppStylesV2.header_action_title,
          status_bar_background:
            AppStylesV2.header_action_status_bar_background ||
            AppStylesV2.background_action,
          status_bar_style: AppStylesV2.header_action_status_bar_content_style,
        };
      }
      return {
        background: AppStylesV2.header_background,
        // icon_background: AppStylesV2.header_icon_background,
        icon_fill: AppStylesV2.dark, // AppStylesV2.header_icon_fill,
        // text: AppStylesV2.header_text,
        // title: AppStylesV2.header_title,
        status_bar_background:
          AppStylesV2.header_status_bar_background ||
          AppStylesV2.background_default,
        status_bar_style: AppStylesV2.header_status_bar_content_style,
      };
    }, [AppStylesV2, type]);

    const statusBarColor = statusBarBackground ?? colors.status_bar_background;

    useFocusEffect(
      useCallback(() => {
        StatusBar.setBarStyle(colors.status_bar_style as StatusBarStyle);
        StatusBar.setBackgroundColor(statusBarColor);
        StatusBar.setTranslucent(true);
      }, [colors, statusBarColor])
    );

    return (
      <>
        <View style={combinedStyle}>
          {/* {showActions && ( */}
          {showActions && (
            <View style={viewStyle.headerContainer}>
              {/* Left: LeftComponent/BackButton */}
              <View style={viewStyle.leftComponent}>
                {showBackButton && (
                  <Button
                    onPress={handleBackIndicator}
                    iconName="ArrowLeft"
                    type={type === 'default'
                      ? BUTTON_TYPES.HEADER_DEFAULT_ICON
                      : BUTTON_TYPES.HEADER_ACTION_ICON}
                    appearance="button_small"
                    iconFill={colors.icon_fill}
                    style={type === 'default' ? viewStyle.actionButton : undefined}
                  />
                )}
                {leftComponent}
              </View>

              {/* Center: Middle Component absolutely centered */}
              {middleComponent && (
                <View style={viewStyle.middleComponent}>{middleComponent}</View>
              )}
              <FadeView style={viewStyle.middleComponent} fade={mode === HEADER_MODE.COMPACT}>
                {

                  <Header
                    headerStyle="DEFAULT"
                    label={headerLabel}
                    weight={headerWeight}
                    color={
                      headerColor ||
                      (type === 'action'
                        ? AppStylesV2.content_inverted
                        : AppStylesV2.content_heading)
                    }
                    // style={{ opacity: mode === HEADER_MODE.DEFAULT ? 0.0 : 1.0 }}
                  />

                }</FadeView>

              {/* Right: RightComponent/Close Button */}
              <View style={viewStyle.rightComponent}>
                {showCloseButton && (
                  <Button
                    onPress={showAlert}
                    type={BUTTON_TYPES.TEXT_ACTION}
                    appearance={BUTTON_APPEARANCE.SMALL}
                    label={{ key: 'Cancel.Button' }}
                    style={type === 'default' ? viewStyle.actionButton : undefined}
                  />
                )}
                {rightActions?.map((action, index) => (
                  <View>
                    {action?.badgeProps?.badge && (
                      <Text
                        label={String(action.badgeProps.badge)}
                        textSize="XXS"
                        color={action?.badgeProps?.textColor}
                        style={{
                          position: 'absolute',
                          top: -2.5,
                          right: -2.5,
                          borderRadius: 20,
                          width: 20,
                          height: 20,
                          backgroundColor: action?.badgeProps?.backgroundColor,
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      />
                    )}
                    <Button
                      key={
                        typeof action.label === 'string'
                          ? action.label
                          : action.label?.key ?? action.iconName ?? index
                      }
                      iconFill={action.iconColor}
                      type={
                        action.label
                          ? BUTTON_TYPES.HEADER_DEFAULT_ICON
                          : type === 'default'
                            ? BUTTON_TYPES.HEADER_DEFAULT_ICON
                            : BUTTON_TYPES.HEADER_ACTION_ICON
                      }
                      style={type === 'default' ? viewStyle.actionButton : undefined}
                      appearance={BUTTON_APPEARANCE.SMALL}
                      {...action}
                    />
                  </View>
                ))}
                {rightComponent}
              </View>
            </View>
          )}

          {/* steps */}
          {stepsProps && (
            <Steps style={viewStyle.stepsContainer} {...stepsProps} />
          )}

          {(headerLabel || subTitleProp || subTitleLabel) && (
            <View
              style={viewStyle.descriptionContainer}
              ref={ref}
              onLayout={headerLayout}>
              {headerLabel && (
                <FadeView  fade={mode === HEADER_MODE.DEFAULT}>
                <Header
                  headerStyle="SCREEN"
                  label={headerLabel}
                  weight={headerWeight}
                  color={
                    headerColor ||
                    (type === 'action'
                      ? AppStylesV2.content_inverted
                      : AppStylesV2.content_heading)
                  }
                  // style={mode === HEADER_MODE.COMPACT && { opacity: 0.01 }}
                />
                </FadeView>
              )}
              {(subTitleProp?.label || subTitleLabel) && (
                <SubTitle
                  label={subTitleProp?.label ?? subTitleLabel!}
                  numberOfLines={0}
                  {...subTitleProp}
                />
              )}
            </View>
          )}

          {bottomComponent && (
            <View style={bottomComponentContainerCombinedStyle}>{bottomComponent}</View>
          )}
        </View>

        {showCloseButton && (
          <ConfirmSheet
            ref={exitSheetRef}
            titleLabel={{ key: 'neoC&P.Exittt.Title1' }}
            descriptionLabel={{ key: 'neoC&P.Exittt.Des1' }}
            confirmButtonLabel={{ key: 'Exit.Button' }}
            cancelButtonLabel={{ key: 'NoThanks.Button' }}
            onConfirm={handleCloseIndicator}
            onCancel={hideAlert}
          />
        )}
      </>
    );
  }
);

export default React.memo(ScreenHeader);
