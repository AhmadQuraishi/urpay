// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {
  Animated,
  Modal,
  TouchableOpacity,
  View,
  TouchableWithoutFeedback,
} from 'react-native';
import styles from './style';
import {Util} from 'urpay/utils';
import Text from '../Text';
import Icon from '../Icons';
import CustomToast from '../customToast';
import {SliderModalModalHeader} from './sliderModalHeader';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  onClose: () => void,
  isModal: boolean,
  showClose?: boolean,
  closeOnClickOutside: boolean,
  closeIconColor: string,
  title?: string,
  bgColor: string,
  titleContainerStyle?: any,
  heightSizes?: Array<number>,
  animationType: 'slide' | 'bounce',
  isCurvyHeader: boolean,
  selectedHeightIndex: number, //index start from 1
  headerIcon: string,
};
export const SliderModal: any = React.forwardRef(
  ({selectedHeightIndex = 0, isModal = true, animationType = 'bounce', ...props}: Props, ref: any): any => {
    const {AppStylesV2} = useTheme();
    const style = useStyle(styles);
    const {width, height} = Util.Functions.GetDeviceDimensions();
    const animationVar = React.useRef(new Animated.Value(0)).current;

    React.useEffect(() => {
      if (selectedHeightIndex === 0) {
        Animated.timing(animationVar, {
          duration: 300,
          toValue: 0,
          useNativeDriver: true,
        }).start();
      } else {
        if (animationType === 'bounce') {
          Animated.spring(animationVar, {
            toValue: -props.heightSizes[selectedHeightIndex - 1],
            useNativeDriver: true,
          }).start();
        } else {
          Animated.timing(animationVar, {
            toValue: -props.heightSizes[selectedHeightIndex - 1],
            duration: 300,
            useNativeDriver: true,
          }).start();
        }
      }
    }, [selectedHeightIndex]);

    const onClose = React.useCallback(() => {
      Animated.timing(animationVar, {
        duration: 300,
        toValue: 0,
        useNativeDriver: true,
      }).start(() => {
        props.onClose();
      });
    }, []);

    React.useImperativeHandle(ref, () => ({
      onClose: onClose,
    }));

    const renderContent = () => (
      <>
        <TouchableWithoutFeedback
          {...getTestId(
            'TouchableWithoutFeedback.91b06bc3-02b9-444d-8040-185d42f30153'
          )}
          onPress={props.closeOnClickOutside === true ? onClose : undefined}>
          <Animated.View
            {...getTestId('Animated.View.051d7842-26ed-49f3-8133-cc528de60d6d')}
            style={[
              style.overlay,
              {
                opacity: animationVar.interpolate({
                  inputRange: [
                    -props.heightSizes[selectedHeightIndex - 1],
                    0,
                  ],
                  outputRange: [0.6, 0],
                  extrapolate: 'clamp',
                }),
              },
            ]}
          />
        </TouchableWithoutFeedback>
        <Animated.View
          {...getTestId('Animated.View.1d76aa63-6346-44d1-afe2-bcdba7833963')}
          style={[
            style.mainContainer,
            false ? style.noBorderRadius : null,
            {
              width: width,
              height: height,
              top: height,
              backgroundColor: props || AppStylesV2.background_default,
              transform: [{translateY: animationVar}],
            },
          ]}>
          <View
            {...getTestId('View.0e0e167f-dca6-45ec-8643-4902eeaab00e')}
            style={{flex: 1}}>
            {false && (
              <SliderModalModalHeader
                {...getTestId(
                  'SliderModalModalHeader.2d27dd5b-3ca7-47df-bf63-b04199c6a2e5'
                )}
                bgColor={props.bgColor || AppStylesV2.background_default}
                headerIcon={props.headerIcon}
              />
            )}
            {typeof props.title !== 'undefined' ? (
              <View
                {...getTestId('View.46e0efaf-472c-4dfc-af7a-50744b34cc34')}
                style={[style.headerContainer, props.titleContainerStyle]}>
                <Text
                  {...getTestId('Text.dcd5aef2-6913-4afa-85eb-123fdde05982')}
                  size={10}
                  color={AppStylesV2.content_paragraph}
                  weight={'bold'}
                  style={{textAlign: 'center'}}>
                  {props.title}
                </Text>
                {props.showClose && (
                  <TouchableOpacity
                    {...getTestId(
                      'TouchableOpacity.ac6b1b0a-9cb4-430b-94ab-2e1e0e0082ee'
                    )}
                    hitSlop={{left: 5, right: 5, top: 5, bottom: 5}}
                    onPress={onClose}
                    style={style.closeIcon}>
                    <Icon
                      {...getTestId(
                        'Icon.5a580818-fad1-458b-8fa6-b0a4b1b27335'
                      )}
                      fill={AppStylesV2.background_dark}
                      name={'Cancel'}
                      width={15}
                      height={15}
                    />
                  </TouchableOpacity>
                )}
              </View>
            ) : null}
            {props.children}
          </View>
        </Animated.View>
      </>
    );

    if (isModal === true) {
      return (
        <Modal
          {...getTestId('Modal.014d44c7-004d-4ed8-bfe2-4ddc99ff4dc5')}
          visible={true}
          statusBarTranslucent={true}
          transparent={true}
          style={{flex: 1}}>
          <CustomToast isParent={false}>{renderContent()}</CustomToast>
        </Modal>
      );
    } else {
      return (
        <View
          {...getTestId('View.fba1d6e0-fe1a-459c-99fb-a1a00cd1929a')}
          style={style.mainContainerNoModule}>
          {renderContent()}
        </View>
      );
    }
  }
);
