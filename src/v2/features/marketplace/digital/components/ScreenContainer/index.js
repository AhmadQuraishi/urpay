// @flow

import * as React from 'react';
import {useCallback, useMemo} from 'react';
import {View} from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import type {BottomAction, HeaderAction, ScreenContainerProps} from './types';
import Button from 'src/components/ButtonV2';
import {useNavigation} from '@react-navigation/core';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Util} from 'src/util/index';
import {style} from './styles';
import {useSelector} from 'react-redux';
import {getIsTabsShowing} from 'urpay/redux/redux.selectors';
import LinearGradient from 'react-native-linear-gradient';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import {AppHeader} from 'src/components/AppHeaderV2';
import {useTranslation} from 'react-i18next';
import Text from 'src/components/TextV2/TextV2';
import ActivityIndicator from 'react-native/Libraries/Components/ActivityIndicator/ActivityIndicator';
import languageUtil from 'urpay/utils/languageUtil';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

export const ScreenContainer = ({
  children,
  title,
  endActions,
  primaryButton,
  secondaryButton,
  onBackPressed,
  withBack,
  noHorizontalPadding,
  withScrollView,
  headerStyle = 'light',
  noTopSafeArea,
  noBottomSafeArea,
  contentStyles,
  contentContainerStyles,
  withContentFillContainer,
  useFloatingButtons,
  floatingButtonsColors,
  floatingButtonsLocations,
  scrollViewProps,
  leftIcon,
  extraHeight,
}: ScreenContainerProps): React.Node => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const ContentWrapperComponent: any = withScrollView
    ? KeyboardAwareScrollView
    : View;
  const isBottomTabsShowing = useSelector(getIsTabsShowing);
  const {t} = useTranslation();
  const navigation = useNavigation();
  const {top, bottom} = useSafeAreaInsets();

  const safeAreaBottomInset = useMemo(
    () => (Util.Functions.IsIOS() ? bottom : 18),
    [bottom]
  );

  const safeAreaTopInset = useMemo(
    () => (Util.Functions.IsIOS() ? top : 0),
    [top]
  );

  const isDarkHeader = React.useMemo(
    () => headerStyle === 'dark',
    [headerStyle]
  );

  const checkAndRenderBack = () => {
    if (leftIcon) {
      return leftIcon;
    } else {
      if (!withBack) {
        return undefined;
      }
    }
    return {
      icon: 'Back',
      action: () => {
        navigation.goBack();
        onBackPressed?.();
      },
    };
  };

  const renderHeaderActions = (actions: HeaderAction[] | null | void) => {
    if (!Array.isArray(actions) || actions.length < 1) {
      return undefined;
    }
    return actions.map(
      ({onPress, icon, iconFill, iconSize, badge, viewStyles}) => ({
        action: onPress,
        iconStyle: viewStyles,
        icon,
        size: iconSize,
        iconFill,
        qty: badge,
        qtyViewStyles: isDarkHeader
          ? styles.qtyViewDarkStyles
          : styles.qtyViewStyles,
        qtyTextColor: isDarkHeader
          ? AppStylesV2.header_action_text
          : AppStylesV2.content_inverted,
      })
    );
  };

  const getButtonStyle = useCallback(
    (buttonType: 'primary' | 'secondary') => {
      return buttonType === 'primary'
        ? styles.primaryButtonContainer
        : styles.secondaryButtonContainer;
    },
    [styles]
  );

  const getButtonTextColor = useCallback(
    (buttonType: 'primary' | 'secondary') => {
      return buttonType === 'primary'
        ? AppStylesV2.content_inverted
        : AppStylesV2.content_action;
    },
    [AppStylesV2]
  );

  const renderBottomButton = useCallback(
    ({type, button}: {type: 'primary' | 'secondary', button: BottomAction}) => {
      const {
        text,
        onPress,
        disabled,
        viewStyles,
        textStyles,
        icon,
        loading,
        renderComponent,
        leftComponent,
        rightComponent,
        viewsContainerStyles,
        buttonContainerStyles,
        iconFill,
        withAmount,
      } = button;
      if (renderComponent) {
        return (
          <View style={[styles.flexRow, viewsContainerStyles]}>
            {leftComponent}
            <View style={styles.fill}>
              <TouchableOpacity
                
                onPress={onPress}
                disabled={disabled}
                style={viewStyles}>
                {renderComponent}
              </TouchableOpacity>
            </View>
            {rightComponent}
          </View>
        );
      }
      if (withAmount) {
        return (
          <View style={[styles.flexRow, viewsContainerStyles]}>
            {leftComponent}
            <View style={styles.fill}>
              <TouchableOpacity
                
                onPress={onPress}
                disabled={disabled}
                style={[
                  getButtonStyle(type),
                  disabled
                    ? type === 'primary'
                      ? styles.buttonPrimaryDisabled
                      : styles.buttonSecondaryOpacity
                    : '',
                  viewStyles,
                ]}>
                {loading ? (
                  <ActivityIndicator color={getButtonTextColor(type)} />
                ) : (
                  <View style={[styles.simpleFlexRow]}>
                    <Text
                      size={'16'}
                      color={getButtonTextColor(type)}
                      style={textStyles}>
                      {text}
                      {'  '}
                    </Text>
                    <View
                      style={{
                        flexDirection: languageUtil.isRTL()
                          ? 'row-reverse'
                          : 'row',
                      }}>
                      <Text
                        size={'16'}
                        color={getButtonTextColor(type)}
                        style={textStyles}>
                        (
                      </Text>
                      <Text
                        size={'16'}
                        color={getButtonTextColor(type)}
                        style={textStyles}>
                        {t('digitalMarketplace.sar')}
                      </Text>
                      <Text
                        size={'16'}
                        color={getButtonTextColor(type)}
                        style={textStyles}>
                        {`${Util.Functions.MoneyFormat(withAmount)} `}
                      </Text>
                      <Text
                        size={'16'}
                        color={getButtonTextColor(type)}
                        style={textStyles}>
                        )
                      </Text>
                    </View>
                  </View>
                )}
              </TouchableOpacity>
            </View>
            {rightComponent}
          </View>
        );
      }

      return (
        <View style={[styles.flexRow, viewsContainerStyles]}>
          {leftComponent}
          <View style={styles.fill}>
            <Button
              
              label={text ?? ''}
              action={onPress}
              type={type}
              icon={icon}
              disabled={disabled}
              iconFill={iconFill}
              loading={loading}
              style={viewStyles}
              fontStyle={textStyles}
              containerStyle={buttonContainerStyles}
            />
          </View>
          {rightComponent}
        </View>
      );
    },
    [getButtonStyle, getButtonTextColor, styles]
  );

  const renderButtons = useCallback(() => {
    if (useFloatingButtons) {
      return (
        <LinearGradient
          
          colors={
            floatingButtonsColors ?? [
              AppStylesV2.background_light + '00',
              AppStylesV2.background_light,
            ]
          }
          locations={floatingButtonsLocations ?? [0, 0.2]}
          style={[
            styles.floatingButton,
            {
              paddingBottom: safeAreaBottomInset,
            },
          ]}>
          {secondaryButton &&
            renderBottomButton({type: 'secondary', button: secondaryButton})}
          {primaryButton &&
            renderBottomButton({type: 'primary', button: primaryButton})}
        </LinearGradient>
      );
    }

    return (
      <View
        
        style={[styles.footer, styles.horizontalPadding]}>
        {secondaryButton &&
          renderBottomButton({type: 'secondary', button: secondaryButton})}
        {primaryButton &&
          renderBottomButton({type: 'primary', button: primaryButton})}
      </View>
    );
  }, [
    primaryButton,
    safeAreaBottomInset,
    secondaryButton,
    useFloatingButtons,
    floatingButtonsColors,
  ]);

  return (
    <View
      
      style={[
        styles.container,
        {
          paddingTop: noTopSafeArea ? 0 : safeAreaTopInset,
          paddingBottom: noBottomSafeArea ? 0 : safeAreaBottomInset,
        },
      ]}>
      {isDarkHeader && (
        <View
          
          style={[
            styles.statusBarBG,
            {height: noTopSafeArea ? 10 : safeAreaTopInset + 10},
          ]}
        />
      )}
      <AppHeader
        type={isDarkHeader ? 'ACTION' : 'DEFAULT'}
        headerText={title}
        leftIcon={checkAndRenderBack()}
        rightIcon={renderHeaderActions(endActions)}
        statusBarStyle={isDarkHeader ? 'transparent' : 'transparent'}
        style={[styles.header, isDarkHeader && styles.darkHeader]}
      />
      <ContentWrapperComponent
        extraHeight={extraHeight}
        
        style={[
          styles.wrapper,
          !withScrollView && styles.spaceBetween,
          {
            paddingBottom: isBottomTabsShowing ? AppStylesV2.tabs_height : 0,
          },
        ]}
        {...((withScrollView && {
          contentContainerStyle: [
            styles.spaceBetween,
            {
              paddingBottom: noBottomSafeArea ? safeAreaBottomInset : 0,
            },
            withContentFillContainer && styles.contentFillContainer,
            contentContainerStyles,
          ],
          ...(scrollViewProps ?? {}),
        }) ??
          {})}>
        <View
          
          style={[
            styles.content,
            !noHorizontalPadding && styles.horizontalPadding,
            contentStyles,
          ]}>
          {children}
        </View>
        {renderButtons()}
      </ContentWrapperComponent>
    </View>
  );
};
