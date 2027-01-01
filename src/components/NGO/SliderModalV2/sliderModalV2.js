// @flow
import * as React from 'react';
import { useEffect, useState } from 'react';
import {
  AccessibilityInfo,
  Platform,
  TouchableOpacity,
  View,
} from 'react-native';
import { Portal } from 'react-native-portalize';
import { Modalize } from 'react-native-modalize';
import style from './sliderModalV2.style';
import { AppHeaderProps } from '../../AppHeader';
import { Loader } from '../../Loader';
import Text from '../../Text';
import Icon from '../../Icons';
import { Button_Icon } from '../../Button.Icon';
import type { ViewStyle } from 'react-native/Libraries/StyleSheet/StyleSheet';
import { useTheme } from 'src/Theme/useTheme';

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
  bgColor?: string,
  scrollEnabled?: boolean,
  withTopPadding?: boolean,
  onModalHeight: (height: number) => void,
  autoCalculateHeight?: boolean,
  icon?: {
    name: string,
    color?: string,
    onClick: () => void,
    style?: ViewStyle,
    width?: number,
    height?: number,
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
};
export const SliderModalV2: any = React.forwardRef<Props>(
  (
    {
      isFullPage = false,
      headerProps = {},
      withTopPadding = true,
      avoidKeyboard = false,
      isLoading = false,
      closeClickOutSide = true,
      Icon = 'ArrowDownWithLine',
      snapPoint = 500,
      withHeader = true,
      alwaysRendered = true,
      withPaddingBottom = true,
      biggerHeader = false,
      panGestureEnabled = true,
      autoCalculateHeight = false,
      ...props
    }: Props,
    ref
  ) => {
    const { AppStylesV2 } = useTheme();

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
      if (typeof props?.onClose === 'function') {
        props?.onClose?.();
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

    React.useImperativeHandle(ref, () => ({
      close: close,
      open: open,
      scrollTop: () => {
        modalContentRef?.current?.scrollTo({ x: 0, y: 0, animated: true });
      },

      scrollTo: (y) => {
        modalContentRef?.current?.scrollTo({ y: y, animated: true });
      },
    }));

    const onPositionChange = (position: 'top' | 'initial') => {
      //check the position
    };

    const onLayout = ({ layout }) => {
      setModalHeight(layout?.height);
      if (typeof props.onModalHeight === 'function') {
        props.onModalHeight(layout?.height);
      }
    };

    return (
      <Portal>
        <Modalize
          ref={modalRef}
          contentRef={modalContentRef}
          withHandle={false}
          sectionListProps={props.sectionListProps}
          avoidKeyboardLikeIOS={
            Platform.OS === 'ios' ? !isReducedMotion : false
          }
          closeOnOverlayTap={true}
          onOverlayPress={onClose}
          onOpened={onOpened}
          onLayout={onLayout}
          FooterComponent={props.footerComponent}
          panGestureEnabled={panGestureEnabled}
          scrollViewProps={{ scrollEnabled: props.scrollEnabled }}
          modalStyle={[
            {
              backgroundColor: props.bgColor
                ? props.bgColor
                : AppStylesV2.background_default,
            },
            props.style,
          ]}
          snapPoint={snapPoint}
          modalHeight={
            props.maxHeight ? props.maxHeight : AppStylesV2.modalHeight
          }
          onPositionChange={onPositionChange}
        >
          {withHeader ? (
            <View
              style={{ width: '100%', alignItems: 'center', marginTop: 20 }}
            >
              <View
                style={{
                  height: 5,
                  width: 40,
                  borderRadius: 2.5,
                  backgroundColor: AppStylesV2.content_paragraph,
                }}
              />
            </View>
          ) : null}
          <View
            style={[
              style.mainContainer,
              {
                paddingTop: withTopPadding ? 20 : 0,
                paddingBottom: withPaddingBottom ? 80 : 0,
                height: autoCalculateHeight === true ? modalHeight : null,
              },
            ]}
          >
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: props.icon ? 'flex-start' : 'flex-end',
              }}
            >
              {props.header && (
                <Text
                  size={biggerHeader === true ? 18 : 8}
                  align={'center'}
                  weight={'bold'}
                  color={AppStylesV2.content_heading}
                  style={style.title}
                >
                  {props.header}
                </Text>
              )}
              {props.icon && (
                <TouchableOpacity
                  onPress={props.icon.onClick}
                  style={
                    props.icon?.style
                      ? props.icon.style
                      : props.icon
                      ? { marginLeft: 15 }
                      : { marginRight: 20 }
                  }
                >
                  <Icon
                    name={props.icon.name}
                    width={props.icon.width || 30}
                    height={props.icon.height || 30}
                    fill={props.icon.color}
                  />
                </TouchableOpacity>
              )}
            </View>
            {isOpen === false && alwaysRendered === false
              ? null
              : props.children}
          </View>
          <Loader visible={isLoading} />
        </Modalize>
      </Portal>
    );
  }
);
type TitleProps = {
  title: string,
  subTitle?: string,
  icon?: { name?: string, onPress: () => void, size?: number, color?: string },
  isSmallTitle: boolean,
  style?: any,
};

export const SliderModalTitle = ({
  isSmallTitle = false,
  ...props
}: TitleProps) => {
  const { AppStylesV2 } = useTheme();

  return (
    <View style={props.style}>
      {props.icon?.onPress ? (
        <View style={{ alignItems: 'flex-start', paddingLeft: 5 }}>
          <Button_Icon
            icon={props.icon?.name}
            color={props.icon?.color || AppStylesV2.secondary_yellow}
            size={props.icon?.size ? props.icon?.size : 15}
            onPress={props.icon?.onPress}
          />
        </View>
      ) : null}
      {props.title ? (
        <Text
          weight={isSmallTitle ? 'light' : 'bold'}
          color={AppStylesV2.content_heading}
          size={isSmallTitle ? 6 : 20}
          style={{ marginTop: props.icon?.onPress ? 0 : 5 }}
          align={'center'}
        >
          {props.title}
        </Text>
      ) : null}
      {props.subTitle ? (
        <Text
          weight={'regular'}
          color={AppStylesV2.content_paragraph}
          size={6}
          style={{ marginTop: 10 }}
          align={'center'}
        >
          {props.subTitle}
        </Text>
      ) : null}
    </View>
  );
};
