// @flow
import * as React from 'react';
import {
  Animated,
  Easing,
  Modal,
  TouchableOpacity,
  View,
  TouchableWithoutFeedback,
} from 'react-native';
import style from './style';
import {Util} from '../../util';
import Text from '../Text';
import {AppStyles} from '../../App.style';
import Icon from '../Icons';
import {BlurContainer} from '../BlurContainer';
import CustomToast from '../customToast';
import {SliderModalModalHeader} from './sliderModalHeader';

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
};
export const SliderModal: any = React.forwardRef(
  (props: Props, ref: any): any => {
    const {width, height} = Util.Functions.GetDeviceDimensions();
    const animationVar = React.useRef(new Animated.Value(0)).current;

    React.useEffect(() => {
      if (props.selectedHeightIndex === 0) {
        Animated.timing(animationVar, {
          duration: 300,
          toValue: 0,
          useNativeDriver: true,
        }).start();
      } else {
        if (props.animationType === 'bounce') {
          Animated.spring(animationVar, {
            toValue: -props.heightSizes[props.selectedHeightIndex - 1],
            useNativeDriver: true,
          }).start();
        } else {
          Animated.timing(animationVar, {
            toValue: -props.heightSizes[props.selectedHeightIndex - 1],
            duration: 300,
            useNativeDriver: true,
          }).start();
        }
      }
    }, [props.selectedHeightIndex]);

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
          onPress={props.closeOnClickOutside === true ? onClose : undefined}>
          <Animated.View
            style={[
              style.overlay,
              {
                opacity: animationVar.interpolate({
                  inputRange: [
                    -props.heightSizes[props.selectedHeightIndex - 1],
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
          style={[
            style.mainContainer,
            props.isCurvyHeader === true ? style.noBorderRadius : null,
            {
              width: width,
              height: height,
              top: height,
              backgroundColor: props.bgColor,
              transform: [{translateY: animationVar}],
            },
          ]}>
          {typeof props.title !== 'undefined' ? (
            <View style={[style.headerContainer, props.titleContainerStyle]}>
              <Text size={7} style={{color: AppStyles.base_color_10}}>
                {props.title}
              </Text>
              {props.showClose && (
                <TouchableOpacity
                  hitSlop={{left: 5, right: 5, top: 5, bottom: 5}}
                  onPress={onClose}
                  style={{padding: 10}}>
                  <Icon
                    fill={
                      props.closeIconColor
                        ? props.closeIconColor
                        : AppStyles.base_color_10
                    }
                    name={'Cancel'}
                    width={15}
                    height={15}
                  />
                </TouchableOpacity>
              )}
            </View>
          ) : null}
          <View style={{flex: 1}}>
            {props.isCurvyHeader === true && <SliderModalModalHeader />}
            {props.children}
          </View>
        </Animated.View>
      </>
    );

    if (props.isModal === true) {
      return (
        <Modal
          visible={true}
          statusBarTranslucent={true}
          transparent={true}
          style={{flex: 1}}>
          <CustomToast isParent={false}>
            <BlurContainer
              type={'light'}
              blurAmount={5}
              style={{width: '100%', height: '100%'}}>
              {renderContent()}
            </BlurContainer>
          </CustomToast>
        </Modal>
      );
    } else {
      return (
        <View style={style.mainContainerNoModule}>
          <BlurContainer
            type={'light'}
            blurAmount={1}
            style={{height: '100%', width: '100%'}}>
            {renderContent()}
          </BlurContainer>
        </View>
      );
    }
  },
);

SliderModal.defaultProps = {
  bgColor: AppStyles.base_color_9,
  selectedHeightIndex: 0,
  isModal: true,
  animationType: 'bounce',
};
