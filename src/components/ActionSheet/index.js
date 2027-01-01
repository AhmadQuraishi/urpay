// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {
  View,
  ActionSheetIOS,
  Animated,
  Platform,
  TouchableOpacity,
  Modal,
  TouchableHighlight,
} from 'react-native';
import {useTranslation} from 'react-i18next';
import Icon from '../Icons';
import Text from '../Text';
import {Util} from 'urpay/utils';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import styles from './style';

type Props = {
  id?: number,
  icon: string,
  iconColor?: string,
  iconWidth?: number,
  type: 'native' | 'android',
  actions: Array<{
    label: string | ((id: number) => React.Node),
    action: () => void,
  }>,
};
export const ActionSheet = React.forwardRef(({icon = 'MoreMenuFilled', iconWidth = 20, ...props}: Props, ref) => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const {t} = useTranslation();
  const containerPadding = React.useRef(10).current;
  //android active menu
  const [isActive, setIsSActive] = React.useState(false);
  //this is the ref for main container of the menu
  const androidMenuRef = React.useRef();
  //animation variable
  const androidAnimationRef = React.useRef(new Animated.Value(0)).current;
  //used to set the actual menu location by get the icon location and get the menu width and subtract them.
  const [menuPosition, setMenuPosition] = React.useState<{
    top: number,
    left: number,
  }>({top: 0, left: 0});
  React.useImperativeHandle(ref, () => ({
    openMenu: openMenu,
  }));
  const openMenu = React.useCallback(() => {
    if (props.type === 'native') {
      if (Platform.OS === 'ios') {
        ActionSheetIOS.showActionSheetWithOptions(
          {
            options: [
              t('general.cancel'),
              ...props.actions.map((action) => action.label),
            ],
            cancelButtonIndex: 0,
          },
          (index) => {
            if (index !== 0) {
              props.actions[index - 1].action(props.id);
            }
          }
        );
      } else {
        setIsSActive(true);
      }
    } else {
      setIsSActive(true);
    }
  }, [isActive, props.actions]);

  const closeMenu = React.useCallback(() => {
    //animate the menu close before change the active state
    Animated.timing(androidAnimationRef, {
      toValue: 0,
      duration: 250,
      useNativeDriver: true,
    }).start(() => {
      setIsSActive(!isActive);
    });
  }, [isActive]);

  /**
   * Get menu icon position and show the menu beside it.
   * @type {function({nativeEvent: *}): void}
   */
  const onLayoutReady = React.useCallback(
    ({nativeEvent}) => {
      //get icon location on the screen
      //get icon location on the screen

      androidMenuRef.current.measure((x, y, width, height, pageX, pageY) => {
        const nativeWidth = nativeEvent.layout.width;

        const iconLeft = pageX;
        const iconTop = pageY;
        const iconWidth = width;

        //remove icon width + padding from the left location
        setMenuPosition({
          top: iconTop,
          left: iconLeft - (nativeWidth - iconWidth + containerPadding),
        });

        Animated.spring(androidAnimationRef, {
          toValue: 1,
          useNativeDriver: true,
        }).start();
      });
    },
    [menuPosition]
  );

  return (
    <View
      {...getTestId('View.bbed2a44-a997-4d0e-9b5b-281affa5a33d')}
      collapsable={Util.Functions.IsIOS() ? true : false}
      ref={androidMenuRef}>
      <TouchableOpacity
        {...getTestId('TouchableOpacity.4a44537a-0810-4d13-a549-8800c8515d3c')}
        onPress={openMenu}
        style={{padding: 5}}>
        <Icon
          {...getTestId('Icon.0ba6087e-6614-43da-bea6-b55942f5e943')}
          name={icon}
          width={iconWidth}
          height={iconWidth}
          fill={props.iconColor ?? AppStylesV2.content_heading}
        />
      </TouchableOpacity>
      <Modal
        {...getTestId('Modal.0998688b-c150-4d70-abb9-429f3e17796d')}
        visible={isActive}
        transparent={true}>
        <TouchableOpacity
          {...getTestId(
            'TouchableOpacity.e3709862-43d2-4963-9d3c-37abfdcb7cb2'
          )}
          onPress={closeMenu}
          activeOpacity={1}
          style={style.closeOverlay}
        />
        <Animated.View
          {...getTestId('Animated.View.798138c4-5b02-4c76-8d21-111d870e29f3')}
          style={[
            style.menuContainer,
            {
              padding: containerPadding,
              top: menuPosition.top,
              left: menuPosition.left,
            },
            {
              opacity: androidAnimationRef,
              transform: [
                {
                  scale: androidAnimationRef.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.5, 1],
                  }),
                },
              ],
            },
          ]}>
          <View
            {...getTestId('View.3683c4cb-a6cc-49b5-8cc3-2030660a4fbb')}
            onLayout={onLayoutReady}>
            {props.actions.map((action, index) => {
              return (
                <TouchableHighlight
                  {...getTestId(
                    'TouchableHighlight.c636e265-3706-4be4-b70e-9e44c316d1b3'
                  )}
                  key={index}
                  activeOpacity={1}
                  underlayColor={AppStylesV2.content_inverted}
                  style={{
                    paddingVertical: 5,
                    backgroundColor: AppStylesV2.background_light,
                  }}
                  onPress={action.action.bind(this, props.id)}>
                  <Text
                    {...getTestId('Text.d9faee56-b0db-47d0-a1ec-d5e4c1a9c83a')}
                    size={4}
                    weight={'regular'}
                    style={style.menuText}>
                    {typeof action.label === 'function'
                      ? action.label(props.id)
                      : action.label}
                  </Text>
                </TouchableHighlight>
              );
            })}
          </View>
        </Animated.View>
      </Modal>
    </View>
  );
});
