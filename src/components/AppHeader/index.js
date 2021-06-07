// @flow
import * as React from 'react';
import {
  View,
  TouchableOpacity,
  StatusBar,
  Animated,
  StyleSheet,
} from 'react-native';
import {hasNotch} from 'react-native-device-info';
import style from './style';
import Icon from '../Icons';
import Text from '../Text';
import {AppStyles} from '../../App.style';
import {Util} from '../../util';
import {GradientContainer} from '../GradientContainer';

type Props = {
  height?: number,
  withGradiant: boolean,
  statusBarColor?: string | 'transparent',
  headerText?: string,
  leftIcon?: {icon: string, action: () => void, fill?: string},
  rightIcon?: Array<{
    icon: string,
    action: () => void,
    fill?: string,
    type?: 'text',
  }>,
  animateValue?: any, //used to hide the right icons on scroll,
  bg?: string,
  style?: any,
  children?: any,
};

const ChildrenContainer = (props: {withGradiant: boolean, style: *}) => {
  if (props.withGradiant === false) {
    return <View style={props.style}>{props.children}</View>;
  } else {
    return (
      <GradientContainer
        colors={AppStyles.gradiant_color_1}
        style={props.style}>
        {props.children}
      </GradientContainer>
    );
  }
};

export const AppHeader = (props: Props): any => {
  //if we passed a child for the component

  const renderDefaultHeader = (withChild: boolean) => {
    const mainStyles = [style.mainContainerNoChildren];
    if (withChild === true) {
      mainStyles.push({backgroundColor: 'transparent'});
    }
    if (!withChild) {
      mainStyles.push(props.style);
    }
    return (
      <View style={mainStyles}>
        {typeof props.leftIcon !== 'undefined' ? (
          <TouchableOpacity
            style={[{flex: 1}]}
            hitSlop={{left: 5, top: 5, right: 5, bottom: 5}}
            onPress={props.leftIcon.action}>
            <Icon
              name={props.leftIcon.icon}
              width={20}
              height={20}
              fill={AppStyles.base_color_10}
            />
          </TouchableOpacity>
        ) : (
          <View style={{flex: 1}} />
        )}
        <Text size={6} style={style.headerText}>
          {props.headerText}
        </Text>
        <Animated.View
          style={[
            style.right_section,
            {
              opacity: props.animateValue
                ? props.animateValue.interpolate({
                    inputRange: [50, 100],
                    outputRange: [0.8, 0],
                  })
                : 1,
            },
          ]}>
          <View style={style.sub_icons_container}>
            {typeof props.rightIcon !== 'undefined' && props.rightIcon.icon ? (
              <TouchableOpacity
                style={[{flex: 1}]}
                hitSlop={{left: 5, top: 5, right: 5, bottom: 5}}
                onPress={props.rightIcon.action}>
                <Icon
                  name={props.rightIcon.icon}
                  width={20}
                  height={20}
                  fill={AppStyles.base_color_10}
                />
              </TouchableOpacity>
            ) : (
              <View style={{flex: 1}} />
            )}
            {/*{typeof props.rightIcon !== 'undefined'?*/}
            {/*    (  <TouchableOpacity*/}
            {/*    onPress={props.rightIcon.action}*/}
            {/*    key={index}*/}
            {/*    style={style.sub_icons_action}>*/}
            {/*    <Text size={5} style={style.header_subText}>*/}
            {/*        {props.rightIcon.icon}*/}
            {/*    </Text>*/}
            {/*</TouchableOpacity>):*/}
            {/*    ( <TouchableOpacity*/}
            {/*        onPress={props.rightIcon.action}*/}
            {/*        key={index}*/}
            {/*        style={style.sub_icons_action}>*/}
            {/*        <Icon*/}
            {/*            name={props.rightIcon.icon}*/}
            {/*            width={20}*/}
            {/*            height={20}*/}
            {/*            fill={props.rightIcon.fill? props.rightIcon.fill : AppStyles.base_color_10}*/}
            {/*        />*/}
            {/*    </TouchableOpacity>)}*/}
            {/*  ? props.rightIcon.map((icon, index) => {*/}
            {/*      if (icon.type === 'text') {*/}
            {/*        return (*/}
            {/*         <TouchableOpacity*/}
            {/*            onPress={icon.action}*/}
            {/*            key={index}*/}
            {/*            style={style.sub_icons_action}>*/}
            {/*            <Text size={5} style={style.header_subText}>*/}
            {/*              {icon.icon}*/}
            {/*            </Text>*/}
            {/*          </TouchableOpacity>*/}
            {/*        );*/}
            {/*      } else {*/}
            {/*        return (*/}
            {/*          // <TouchableOpacity*/}
            {/*          //   onPress={icon.action}*/}
            {/*          //   key={index}*/}
            {/*          //   style={style.sub_icons_action}>*/}
            {/*          //   <Icon*/}
            {/*          //     name={icon.icon}*/}
            {/*          //     width={20}*/}
            {/*          //     height={20}*/}
            {/*          //     fill={icon.fill ? icon.fill : AppStyles.base_color_10}*/}
            {/*          //   />*/}
            {/*          // </TouchableOpacity>*/}
            {/*        );*/}
            {/*      }*/}
            {/*    })*/}
            {/*  : null}*/}
          </View>
        </Animated.View>
      </View>
    );
  };
  if (props.children) {
    return (
      <ChildrenContainer withGradiant={props.withGradiant} style={props.style}>
        <View style={[{flexDirection: 'column'}]}>
          <StatusBar
            barStyle={'light-content'}
            backgroundColor={`rgba(${Util.Functions.HexToRgb(
              AppStyles.body_bg_color_2,
            )},0.8)`}
          />

          {typeof props.headerText !== 'undefined' && renderDefaultHeader(true)}
          {/*check if we have title with the children*/}
          <View
            style={[
              style.mainContainerWithChildren,
              {
                minHeight:
                  typeof props.headerText === 'undefined'
                    ? AppStyles.header_height
                    : 0,
                marginTop: typeof props.headerText === 'undefined' ? 0 : 5,
              },
            ]}>
            {props.children}
          </View>
        </View>
      </ChildrenContainer>
    );
  } else {
    return (
      <>
        <StatusBar
          barStyle={'light-content'}
          backgroundColor={`rgba(${Util.Functions.HexToRgb(
            AppStyles.primary_color_1,
          )},0.8)`}
        />
        {renderDefaultHeader()}
      </>
    );
  }
};

AppHeader.defaultProps = {
  height: AppStyles.header_height,
};
