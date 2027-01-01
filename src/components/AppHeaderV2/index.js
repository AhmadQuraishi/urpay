// @flow
import * as React from 'react';
import {
  I18nManager,
  StatusBar,
  TouchableOpacity,
  View,
  StyleProp,
} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import type {ViewStyle} from 'react-native/Libraries/StyleSheet/StyleSheet';
import {Util} from 'urpay/utils';
import {Avatar} from '../Avatar';
import Icon from '../IconsV2';
import Text from '../TextV2';
import styles from './style';
import getTestId from 'src/util/getTestId';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import TextV2 from '../TextV2';

export type AppHeaderProps = {
  headerText?: string,
  headerBackground?: string,
  leftComponent?: any,
  leftText?: {
    leftText: string,
    action: () => void,
  },
  leftIcon?: {
    size?: number,
    icon: string,
    action: () => void,
    leftText?: Array,
    type?: 'text' | 'img',
  },
  rightIcon?: Array<{
    size?: number,
    icon: string,
    action: () => Promise<void> | void,
    type?: 'text' | 'icon',
    qty?: number,
    showDot?: boolean,
    disabled?: boolean,
    qtyViewStyles?: StyleProp<ViewStyle>,
    qtyTextColor?: string,
    iconStyle?: any,
    textColor?: any,
  }>,
  style?: any,
  children?: any,
  returendComponent?: () => void,
  type?: 'ACTION' | 'DEFAULT',
  disableSafeArea?: boolean,
};

export const AppHeader = (props: AppHeaderProps): any => {
  const {disableSafeArea} = props;

  const withSafeArea =
   disableSafeArea !== undefined
      ?!disableSafeArea
      : props.type !== 'ACTION';

  const {top} = useSafeAreaInsets();
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);

  const colors = React.useMemo(() => {
    if (props.type === 'ACTION') {
      return {
        background:
          props.headerBackground || AppStylesV2.header_action_background,
        icon_background: AppStylesV2.header_action_icon_background,
        icon_fill: AppStylesV2.header_action_icon_fill,
        text: AppStylesV2.header_action_text,
        title: AppStylesV2.header_action_title,
        status_bar_background:
          AppStylesV2.header_action_status_bar_background ||
          AppStylesV2.background_action,
        status_bar_style: AppStylesV2.header_action_status_bar_content_style,
      };
    }
    return {
      background: props.headerBackground || AppStylesV2.header_background,
      icon_background: AppStylesV2.header_icon_background,
      icon_fill: AppStylesV2.header_icon_fill,
      text: AppStylesV2.header_text,
      title: AppStylesV2.header_title,
      status_bar_background:
        AppStylesV2.header_status_bar_background ||
        AppStylesV2.background_default,
      status_bar_style: AppStylesV2.header_status_bar_content_style,
    };
  }, [AppStylesV2, props.type, props.headerBackground]);

  const renderDefaultHeader = () => {
    const shellStyle = {
      backgroundColor: colors.background,
      paddingTop: withSafeArea ? top : 0,
    };

    const headerBody = (
      <>
        <StatusBar
          barStyle={colors.status_bar_style}
          backgroundColor={colors.status_bar_background}
        />
        <View
          style={[
            style.mainContainerNoChildren,
            {
              blurRadius: 900,
              blurEffect: 'systemMaterialDark',
            },
            props.style,
          ]}>
          <View style={style.leftIconContainer}>
            {props?.leftText && (
              <TouchableOpacity onPress={props?.leftText?.action}>
                <TextV2 color={colors.icon_fill} size="14">
                  {props?.leftText?.leftText}
                </TextV2>
              </TouchableOpacity>
            )}
            {props?.leftComponent ? (
              <View>{props?.leftComponent}</View>
            ) : (
              typeof props.leftIcon !== 'undefined' && (
                <TouchableOpacity
                  {...getTestId('left-icon-back')}
                  hitSlop={{left: 5, top: 5, right: 5, bottom: 5}}
                  onPress={props.leftIcon?.action}
                  disabled={props.leftIcon?.disabled}>
                  <View style={{flexDirection: 'row', alignItems: 'center'}}>
                    {props.leftIcon.type == 'img' ||
                    props.leftIcon.type == 'text' ? (
                      <Avatar
                        name={props.leftIcon.icon}
                        bgColor={Util.Functions.GetNameBgColor(
                          props.leftIcon.icon
                        )}
                        type={props.leftIcon.type}
                        size={42}
                        onPress={props.leftIcon?.action}
                        withBorder={true}
                      />
                    ) : (
                      <View
                        {...getTestId('right-icon-item')}
                        style={[
                          style.IconContainer,
                          {
                            backgroundColor: colors.icon_background,
                            // props.leftIcon.iconBgColor ||
                            // getIconBackgroundColor(),
                          },
                        ]}>
                        <Icon
                          name={props?.leftIcon?.icon ?? ''}
                          width={18}
                          height={18}
                          fill={colors.icon_fill}
                          // style={props.leftIcon?.style}
                        />
                      </View>
                    )}

                    {props?.leftIcon?.leftText && (
                      <View style={{marginHorizontal: 8, minWidth: 170}}>
                        {props?.leftIcon?.leftText.map((item, ind) => {
                          if (ind == 0) {
                            return (
                              <View key={`left-Icon-${ind}`}>
                                <Text
                                  style={{
                                    fontFamily:
                                      I18nManager.isRTL === true
                                        ? 'SF Arabic'
                                        : 'SF Pro',
                                  }}
                                  size={'12'}
                                  weight={'light'}
                                  color={colors.text}>
                                  {item}
                                </Text>
                              </View>
                            );
                          } else {
                            return (
                              <View key={`left-Icon-text-${ind}`}>
                                <Text
                                  size={'16'}
                                  weight="bold"
                                  color={colors.text}>
                                  {item}
                                </Text>
                              </View>
                            );
                          }
                        })}
                      </View>
                    )}
                  </View>
                </TouchableOpacity>
              )
            )}
          </View>
          <View
            style={{
              flex: 2.5,
            }}>
            <Text
              size={'16'}
              style={[style.headerText]}
              color={colors.title}
              weight={'regular'}>
              {props.headerText}
            </Text>
          </View>
          <View style={style.rightIconContainer}>
            {typeof props.rightIcon !== 'undefined' &&
              props.rightIcon.map((icon, index) => {
                if (icon.type === 'text') {
                  return (
                    <TouchableOpacity
                      {...getTestId(`right-icon-${index}`)}
                      key={`right-Icon-${index}`}
                      onPress={icon.action}
                      disabled={icon.disabled}
                      style={[
                        icon?.iconStyle,
                        icon.disabled && {opacity: 0.5},
                      ]}>
                      <Text size={'14'} color={icon?.textColor ?? colors.text}>
                        {icon.icon}
                      </Text>
                    </TouchableOpacity>
                  );
                } else {
                  return (
                    <TouchableOpacity
                      {...getTestId(`right-icon-${index}`)}
                      key={`right-Icon-text-${index}`}
                      onPress={icon.action}
                      disabled={icon.disabled}
                      style={[
                        style.IconContainer,
                        {
                          backgroundColor: colors.icon_background,
                        },
                        icon.disabled && {opacity: 0.5},
                        icon?.iconStyle,
                      ]}>
                      <Icon
                        name={icon.icon}
                        width={icon.size ?? 18}
                        height={icon.size ?? 18}
                        fill={colors.icon_fill}
                      />

                      {icon?.showDot && <View style={style.dot} />}
                      {icon.qty && (
                        <View style={[style.qty, icon.qtyViewStyles]}>
                          <Text
                            size={'10'}
                            style={{
                              textAlign: 'center',
                              alignItems: 'center',
                              color: icon.qtyTextColor ?? colors.text,
                            }}>
                            {icon.qty}
                          </Text>
                        </View>
                      )}
                    </TouchableOpacity>
                  );
                }
              })}
            {typeof props.returendComponent !== 'undefined' &&
              props.returendComponent()}
          </View>
        </View>
      </>
    );

    return <View style={shellStyle}>{headerBody}</View>;
  };
  if (props.children) {
    return (
      <View>
        <View style={[{flexDirection: 'column'}]}>
          {typeof props.headerText !== 'undefined' && renderDefaultHeader()}
          {/*check if we have title with the children*/}
          <View
            style={[
              style.mainContainerWithChildren,
              {
                minHeight:
                  typeof props.headerText === 'undefined'
                    ? AppStylesV2.header_height
                    : 0,
                marginTop: typeof props.headerText === 'undefined' ? 0 : 5,
              },
            ]}>
            {props.children}
          </View>
        </View>
      </View>
    );
  } else {
    return <>{renderDefaultHeader()}</>;
  }
};
