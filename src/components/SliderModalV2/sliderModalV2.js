// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useEffect, useState} from 'react';
import {
  AccessibilityInfo,
  Platform,
  TouchableOpacity,
  View,
  Dimensions
} from 'react-native';
import {Portal} from 'react-native-portalize';
import {Modalize} from 'react-native-modalize';
import styles from './sliderModalV2.style';
import {AppHeaderProps} from '../AppHeader';
import {Loader} from '../Loader';
import Text from '../Text';
import Icon from '../Icons';
import {Button_Icon} from '../Button.Icon';
import {isIos} from 'react-native-modalize/lib/utils/devices';
import type {ViewStyle} from 'react-native/Libraries/StyleSheet/StyleSheet';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  header: string,
  isLoading?: boolean,
  isFullPage?: boolean,
  closeClickOutSide?: boolean,
  footerComponent?: React.Node,
  biggerHeader: boolean,
  headerProps: AppHeaderProps,
  avoidKeyboard?: boolean,
  onClose: () => void,
  onOpened: () => void,
  maxHeight?: number,
  snapPoint?: number,
  Icon: string,
  backgroundColor?: string,
  scrollEnabled?: boolean,
  bounces?: boolean,
  withTopPadding?: boolean,
  onModalHeight: (height: number) => void,
  autoCalculateHeight?: boolean,
  icon?: {
    name: string,
    color: string,
    onClick: () => void,
  },
  withHeader: boolean,
  alwaysRendered: boolean,
  withPaddingBottom?: boolean,
  panGestureEnabled?: boolean,
  y?: any,
  sections?: any,
  renderItem?: any,
  renderSectionHeader?: any,
  showsVerticalScrollIndicator?: boolean,
  headerLineColor?: string,
  headerLineWidth?: number,
  headerMarginTop?: number,
  headerLineHeight?: number,
  headerLineStyle?: any,
  style?: ViewStyle,
  overlayStyle?: ViewStyle,
};
export const SliderModalV2: any = React.forwardRef<Props>(
  ({isFullPage = false, headerProps = {}, withTopPadding = true, avoidKeyboard = false, isLoading = false, closeClickOutSide = true, Icon = 'ArrowDownWithLine', snapPoint = 500, withHeader = true, alwaysRendered = true, withPaddingBottom = true, biggerHeader = false, panGestureEnabled = true, autoCalculateHeight = false, bounces = true, ...props}: Props, ref) => {
    const {AppStylesV2} = useTheme();

    const [isOpen, setIsOpen] = React.useState(false);
    const [modalHeight, setModalHeight] = React.useState(null);
    const modalRef = React.useRef();
    const modalContentRef = React.useRef();
    const [isReducedMotion, setIsReducedMotion] = useState(false);
    useEffect(() => {
      checkIsReducedMotionEnabled().then();
    }, []);
    const checkIsReducedMotionEnabled = async () => {
      const isMotionReduced = await AccessibilityInfo.isReduceMotionEnabled();
      setIsReducedMotion(isMotionReduced);
    };

    const onClose = () => {
      if (typeof props.onClose === 'function') {
        props.onClose();
      }
    };

    const onOpened = () => {
      if (typeof props.onOpened === 'function') {
        props.onOpened();
      }
    };
    const close = () => {
      modalRef?.current?.close();
      if (alwaysRendered === false) {
        setIsOpen(false);
      }
    };

    const open = (des: 'default' | 'top' = 'default') => {
      if (alwaysRendered === false) {
        setIsOpen(true);
      }
      modalRef?.current?.open(des);
    };

    const onOverlayPress = () => {
      if (typeof props.onOverlayPress === 'function') {
        props.onOverlayPress();
      }
    };

    React.useImperativeHandle(ref, () => ({
      close: close,
      open: open,
      scrollTop: () => {
        modalContentRef?.current?.scrollTo({x: 0, y: 0, animated: true});
      },

      scrollTo: (y) => {
        modalContentRef?.current?.scrollTo({y: y, animated: true});
      },
    }));

    const onPositionChange = (position: 'top' | 'initial') => {
      //check the position
    };

    const onLayout = ({layout}) => {
      setModalHeight(layout?.height);
      if (typeof props.onModalHeight === 'function') {
        props.onModalHeight(layout?.height);
      }
    };

    const returnTrueThenFalse = () =>
      new Promise((resolve) => setTimeout(() => resolve(false), 1000));

    const handleAvoidKeyboardLikeIOS = () => {
      return isIos ? true : returnTrueThenFalse().then();
    };

    return (
      <Portal {...getTestId('Portal.bb1bccc4-bfa5-4c0c-a095-580e707e3b5e')}>
        <Modalize
          {...getTestId('Modalize.65fc8f74-c0fa-4c6a-9984-47fe50580084')}
          ref={modalRef}
          contentRef={modalContentRef}
          withHandle={false}
          sectionListProps={props.sectionListProps}
          avoidKeyboardLikeIOS={
            Platform.OS === 'ios'
              ? !isReducedMotion && avoidKeyboard
              : false
          }
          {...(props.enableKeyboardHandling
            ? {
                keyboardAvoidingBehavior: Platform.select({
                  ios: 'padding',
                  android: 'height',
                }),
                keyboardAvoidingOffset: Platform.select({ios: 40, android: 0}),
              }
            : {})}
          onClosed={onClose}
          onOpened={onOpened}
          onLayout={onLayout}
          onOverlayPress={onOverlayPress}
          closeOnOverlayTap={closeClickOutSide}
          FooterComponent={props.footerComponent}
          panGestureEnabled={panGestureEnabled}
          scrollViewProps={{
            scrollEnabled: props.scrollEnabled,
            keyboardDismissMode: 'on-drag',
            keyboardShouldPersistTaps: 'always',
            bounces: props?.bounces,
          }}
          // duplicated
          // avoidKeyboardLikeIOS={handleAvoidKeyboardLikeIOS()}
          modalStyle={[
            props.style,
            {
              backgroundColor:
                props.backgroundColor || AppStylesV2.background_default,
            },
          ]}
          overlayStyle={props.overlayStyle}
          snapPoint={snapPoint}
          {...(props.enableKeyboardHandling
            ? {adjustToContentHeight: true}
            : {
                modalHeight: props.maxHeight
                  ? props.maxHeight
                  : AppStylesV2.modalHeight,
              })}
          onPositionChange={onPositionChange}>
          {/*<CustomToast isParent={false} />*/}
          {withHeader ? (
            <View
              {...getTestId('View.409a2074-6d13-4cbe-9726-c4c974663c15')}
              style={{
                width: '100%',
                alignItems: 'center',
                marginTop: props.headerMarginTop ? props.headerMarginTop : 20,
              }}>
              <View
                {...getTestId('View.c07da7da-ac58-4727-857e-c63ae0c21af2')}
                style={[
                  {
                    height: props.headerLineHeight ? props.headerLineHeight : 5,
                    width: props.headerLineWidth ? props.headerLineWidth : 40,
                    borderRadius: 2.5,
                    backgroundColor: props.headerLineColor
                      ? props.headerLineColor
                      : AppStylesV2.content_paragraph,
                  },
                  props?.headerLineStyle,
                ]}
              />
            </View>
          ) : null}
          <View
            {...getTestId('View.0037f9ec-10f2-4eb0-bc46-cae3c567a453')}
            style={[
              styles.mainContainer,
              {
                paddingTop: withTopPadding ? 20 : 0,
                paddingBottom: withPaddingBottom ? 80 : 0,
                height: autoCalculateHeight === true ? modalHeight : null,
                backgroundColor:
                  props.backgroundColor || AppStylesV2.background_default,
              },
            ]}>
            <View
              {...getTestId('View.5063fe7b-2d70-4e16-a161-bb9a390dd7ac')}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'flex-end',
                backgroundColor: AppStylesV2.background_default,
              }}>
              {props.header && (
                <Text
                  {...getTestId('Text.ca9c72e4-f708-4f5e-bcdd-4f4f3d875fb2')}
                  size={biggerHeader === true ? 18 : 8}
                  align={'center'}
                  weight={'bold'}
                  style={styles.title}>
                  {props.header}
                </Text>
              )}
              {props.icon && (
                <TouchableOpacity
                  {...getTestId(
                    'TouchableOpacity.b77cd11f-7904-49f0-b2b2-90ba2062a0ca'
                  )}
                  onPress={props.icon.onClick}
                  style={{marginRight: 20}}>
                  <Icon
                    {...getTestId('Icon.c9df600c-3f46-4ae3-9cbd-b36389780a2a')}
                    name={props.icon.name}
                    width={30}
                    height={30}
                    fill={props.icon.color}
                  />
                </TouchableOpacity>
              )}
            </View>
            {isOpen === false && alwaysRendered === false
              ? null
              : props.children}
          </View>
          <Loader
            {...getTestId('Loader.73aae775-6f00-43a8-9512-632a700bd852')}
            visible={isLoading}
          />
        </Modalize>
      </Portal>
    );
  }
);
type TitleProps = {
  title: string,
  subTitle?: string,
  icon?: {name?: string, onPress: () => void, size?: number, color?: string},
  isSmallTitle: boolean,
  style?: any,
};

export const SliderModalTitle = ({isSmallTitle = false, ...props}: TitleProps) => {
  const {AppStylesV2} = useTheme();
  return (
    <View
      {...getTestId('View.f670f18a-03cf-4501-ae24-c14f0edcfc23')}
      style={props.style}>
      {props.icon?.onPress ? (
        <View
          {...getTestId('View.c1af489e-4dce-4c50-8605-521fcb01ee10')}
          style={{alignItems: 'flex-start', paddingLeft: 5}}>
          <Button_Icon
            icon={props.icon?.name}
            color={props.icon?.color || AppStylesV2.button_primary}
            size={props.icon?.size ? props.icon?.size : 22}
            onPress={props.icon?.onPress}
          />
        </View>
      ) : null}
      {props.title ? (
        <Text
          {...getTestId('Text.9c75cabd-3550-4f4b-b1c2-0e160fa7d94b')}
          weight={isSmallTitle ? 'light' : 'bold'}
          color={AppStylesV2.content_heading}
          size={isSmallTitle ? 6 : 20}
          style={{marginTop: props.icon?.onPress ? 0 : 5}}
          align={'center'}>
          {props.title}
        </Text>
      ) : null}
      {props.subTitle ? (
        <Text
          {...getTestId('Text.65ee6655-f13b-4d89-af7a-66c664b97c69')}
          weight={'regular'}
          color={AppStylesV2.neutrals_400}
          size={6}
          style={{marginTop: 10}}
          align={'center'}>
          {props.subTitle}
        </Text>
      ) : null}
    </View>
  );
};

