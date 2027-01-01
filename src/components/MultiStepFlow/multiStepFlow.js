// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useEffect, useMemo} from 'react';
import {Animated, Dimensions, Easing, View} from 'react-native';
import styles from './multiStepFlow.style';
import {Util} from 'urpay/utils';
import {useTranslation} from 'react-i18next';
import {useIsFocused} from '@react-navigation/native';
import type {ViewStyle} from 'react-native/Libraries/StyleSheet/StyleSheet';
import languageUtil from 'urpay/utils/languageUtil';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import AppContext from 'src/util/AppContext';
import {analytics} from 'src/analytics';

type Props = {
  activeStep: number,
  mainWidth: number,
  states?: Object,
  unmountComp?: boolean,
  //tell which components wants the to not unmount
  keepComponentIndex?: number[],
  children: React.Node[],
  slideOnStart: boolean,
  style?: ViewStyle,
};
export const MultiStepFlowContext = React.createContext(null);
export const MultiStepFlow = ({mainWidth = Dimensions.get('window').width, activeStep = 0, unmountComp = true, slideOnStart = true, ...props}: Props) => {
  const {logScreenView} = props;
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const {i18n} = useTranslation();
  const animationRef = React.useRef(new Animated.Value(0)).current;
  const [selectedStep, setSelectedStep] = React.useState(activeStep);
  const firstStepIndex = React.useRef(activeStep).current;
  const onInin = React.useRef(true);

  const focused = useIsFocused();
  const slidingAnimationDisabled = React.useRef(false);

  React.useEffect(() => {
    if (focused) {
      Util.Functions.LayoutAnimation('easeInEaseOut');
      slidingAnimationDisabled.current = true;
    }
  }, [focused]);

  const childrenNames = useMemo(() => {
    return React.Children.map(props.children, (child) => {
      if (React.isValidElement(child)) {
        return child.props.displayName || child.type.name || 'NextPage';
      }
      return 'NextPage';
    });
  }, [props.children?.length]);

  const currentPageName = useMemo(() => {
    return `${AppContext.getCurrentRoute()}.${childrenNames[activeStep]}`;
  }, [childrenNames, activeStep]);

  useEffect(() => {
    if (!logScreenView || !logScreenView?.(currentPageName)) {
      analytics.logScreenView(currentPageName);
    }
  }, [currentPageName]);

  React.useEffect(() => {
    setSelectedStep(activeStep);
  }, [activeStep]);

  React.useEffect(() => {
    setSelectedStep(activeStep);
    Animated.timing(animationRef, {
      toValue: selectedStep,
      duration:
        (props?.slideOnStart === false && onInin.current === true) ||
        slidingAnimationDisabled.current
          ? 0
          : 400,
      easing: Easing.back(2),
      useNativeDriver: true,
    }).start(() => {
      slidingAnimationDisabled.current = false;
    });
    if (onInin.current === true) {
      onInin.current = false;
    }
  }, [selectedStep]);

  return (
    <View
      {...getTestId('View.5c4bf0e3-f344-4567-9d89-0c7ea17953d7')}
      style={[
        {
          overflow: 'hidden',
          alignItems: 'flex-start',
          width: '100%',
          padding: 0,
          backgroundColor: style.backgroundColor,
        },
        props.style,
      ]}>
      <Animated.View
        {...getTestId('Animated.View.56ffd3e2-90fc-481a-bd00-21bb9602069f')}
        style={[
          style.mainContainer,
          {
            width:
              Util.Functions.GetDeviceDimensions().width *
              (props.children?.length || 1),
            transform: [
              {
                translateX: animationRef.interpolate({
                  inputRange: props.children.map((x, index) => index),
                  outputRange: props.children.map((x, index) =>
                    languageUtil.isRTL()
                      ? index * mainWidth
                      : -index * mainWidth
                  ),
                }),
              },
            ],
          },
          props.animatedContainerStyle,
        ]}>
        <MultiStepFlowContext.Provider
          {...getTestId(
            'MultiStepFlowContext.Provider.17ff4335-3f1c-4458-8cf1-9d2d5993a1ae'
          )}
          value={props.states || {}}>
          {props.children.map((Comp, index) => {
            return (
              <View
                {...getTestId('View.94c8c0fe-3c4f-4f2b-938b-b2318ecff530')}
                key={index}
                style={{width: mainWidth}}>
                {unmountComp === false &&
                props.keepComponentIndex.indexOf(index) > -1 ? (
                  <View
                    {...getTestId('View.99f9ebac-ffd1-4297-9726-4379986c2281')}
                    style={[
                      {display: selectedStep === index ? 'flex' : 'none'},
                      props.innerContainerStyle,
                    ]}>
                    {Comp}
                  </View>
                ) : index === selectedStep ? (
                  <View
                    {...getTestId('View.f7d1e669-543c-44ef-a2b9-69f1199db092')}
                    style={[props.innerContainerStyle]}>
                    {Comp}
                  </View>
                ) : null}
              </View>
            );
          })}
        </MultiStepFlowContext.Provider>
      </Animated.View>
    </View>
  );
};
