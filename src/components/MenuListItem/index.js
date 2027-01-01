// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {TouchableWithoutFeedback, View} from 'react-native';
import style from './style';
import {useTranslation} from 'react-i18next';
import Text from '../TextV2';
import {Avatar} from '../Avatar';
import Icons from '../IconsV2';
import Switcher from '../InputFieldsV2/Switcher';
import {CheckBoxV2} from '../CheckboxV2';
import {Radio_Button} from '../InputFieldsV2/RadioButton/radioButton';
import Card from '../CardV2';
import {AmountCurrency} from '../AmountCurrency';
import type {
  TextStyle,
  ViewStyle,
} from 'react-native/Libraries/StyleSheet/StyleSheet';
import Icon from 'src/components/IconsV2';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import Flag from '../Flag';

type Props = {
  type:
    | 'default'
    | 'arrow'
    | 'switch'
    | 'radio'
    | 'checkBox'
    | 'text'
    | 'amount'
    | 'rightIcon',
  text: string,
  icon?: any, //Avatar Component Props
  onPress?: () => Promise<void> | void,
  isCard?: boolean,
  disabled?: boolean,
  withBorderBottom?: boolean,
  rightComponentProps?: any,
  subText?: string | {text: string, color: any},
  containerStyle?: ViewStyle,
  textStyle?: TextStyle,
  subTextStyle?: TextStyle,
  subTextProps?: {
    size?: '46' | '42' | '24' | '20' | '18' | '16' | '14' | '12' | '10',
    weight?: 'bold' | 'light' | 'regular',
    align?: 'center' | 'left' | 'right',
    color?: string,
    numberOfLines?: number,
    style?: TextStyle,
  },
  amount?: number | {amount: number, amountColor: string, currency?: string},
  rightText?: string | {text: string, color: any},
  isComingSoon?: boolean,
  textProps?: Object,
  backgroundColor?: string,
  withEdg?: boolean,
  textCardColor?: string,
  isSelected?: string,
  withLeftCheckBox?: boolean,
  isFlag?: boolean,
  countryIsoCode?: string,
  flagType?: 'rect' | 'flat',
};

export const ListItem = ({type = 'default', textProps = {}, isCard = false, withBorderBottom = true, withEdg = false, ...props}: Props): React.Node => {
  const {t} = useTranslation();
  const size = props.size || 42;

  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);

  const getRightComponent = () => {
    switch (type) {
      case 'arrow':
        return (
          <Icons
            {...getTestId(
              'Icons.2fd53aaf-4eef-4b00-b9f1-f857568934aa.' + props.index
            )}
            name={'ArrowRight'}
            width={20}
            height={20}
            fill={AppStylesV2.content_paragraph}
          />
        );
      case 'switch':
        return (
          <Switcher
            {...getTestId(
              'Switcher.df3ae5a4-251e-4477-bdc9-cb0f90c4727e.' + props.index
            )}
            name={`${type}_${props.index}`}
            {...props.rightComponentProps}
          />
        );
      case 'checkBox':
        return (
          <CheckBoxV2
            {...getTestId('CheckBoxV2.ac376b73-4bd8-4b99-8115-eddd93452bd7')}
            index={props.index}
            {...props.rightComponentProps}
          />
        );
      case 'radio':
        return (
          <Radio_Button
            {...getTestId('Radio_Button.7f08ea40-845b-4185-a31c-bca65f96ce12')}
            index={props.index}
            {...props.rightComponentProps}
            type={'outlined'}
          />
        );
      case 'text':
        return (
          <Text
            {...getTestId(
              'Text.5e6e06f4-36a2-4e49-830f-e16cf9003ae3.' + props.index
            )}
            size={'12'}
            color={props.rightText.color ?? AppStylesV2.content_paragraph}>
            {typeof props.rightText === 'string'
              ? props.rightText
              : props.rightText?.text}
          </Text>
        );
      case 'amount':
        return (
          <AmountCurrency
            {...getTestId(
              'AmountCurrency.c7527ac3-3cf5-4f9a-ad0b-a50d08126d01.' +
                props.index
            )}
            index={props.index}
            currency={props.amount?.currency || t('general.sar')}
            amount={props.amount?.amount ?? props.amount}
            amountColor={props.amount?.amountColor}
            currencyColor={props.amount?.amountColor}
            currencyStyle={{marginBottom: 2}}
            amountSize={'18'}
            currencySize={'12'}
          />
        );
      case 'rightIcon':
        return (
          <Avatar
            hitSlop={5}
            color={AppStylesV2.background_light}
            size={32}
            type={'icon'}
            bgColor={AppStylesV2.background_light}
            {...props.rightComponentProps}
          />
        );
      default:
        return null;
    }
  };

  if (isCard) {
    return (
      <Card
        index={props.index}
        withShadow={true}
        onPress={props.onPress}
        style={[styles.cardStyle, props.containerStyle]}
        backgroundColor={props.backgroundColor ?? AppStylesV2.background_light}
        withEdg={withEdg}
        isSelected={props.isSelected}>
        {props.isComingSoon === true && (
          <View
            style={{
              position: 'absolute',
              right: 10,
              backgroundColor: 'lightgray',
              padding: 5,
              borderRadius: 10,
            }}>
            <Text size={'12'} color={AppStylesV2.content_inverted}>
              {t('ComingSoon.Label')}
            </Text>
          </View>
        )}
        {props?.withLeftCheckBox && (
          <CheckBoxV2
            isActive={props.isSelected}
            onClick={props.onPress}
            size={20}
            // rounded
          />
        )}
        <View
          {...getTestId(
            'View.74877165-fd47-4add-9a1a-a43335e63476.' + props.index
          )}
          style={[styles.cardStyle, {flex: 1}]}>
          {props.icon ? (
            props?.icon?.asIconWithNoBG ? (
              props.isFlag ? (
                <Flag
                  {...props.icon}
                  countryIsoCode={props.countryIsoCode}
                  type={props.flagType}
                />
              ) : (
                <Icon
                  width={size}
                  height={size}
                  disabled={true}
                  {...props.icon}
                />
              )
            ) : (
              <Avatar
                color={props.icon.iconFill || AppStylesV2.content_inverted}
                size={size}
                type={'icon'}
                disabled={true}
                {...props.icon}
              />
            )
          ) : null}

          <Text
            {...getTestId(
              'Text.11e9cc41-5903-4c41-b1b2-aeb0f39972ec.' + props.index
            )}
            size={'16'}
            weight={'light'}
            color={props?.textCardColor || AppStylesV2.content_inverted}
            style={[{marginLeft: 8}, props.textStyle]}>
            {props.text}
          </Text>
          {props.subText && (
            <Text
              {...getTestId(
                'Text.eac05b2e-9fb1-4278-be9f-258970adc4a6.' + props.index
              )}
              size={'12'}
              weight={'light'}
              style={{marginTop: 4}}
              color={props.subText.color ?? AppStylesV2.neutrals_200}>
              {props.subText || props.subText.text}
            </Text>
          )}
        </View>
        {getRightComponent()}
      </Card>
    );
  }

  return (
    <TouchableWithoutFeedback
      {...getTestId(
        'TouchableWithoutFeedback.af5035ae-a8e2-4fd4-9452-40564ccbb18f.' +
          props.index
      )}
      onPress={props.onPress}
      onLongPress={props.onLongPress}
      disabled={props.disabled}>
      <View
        {...getTestId(
          'View.b0241ca1-0ef4-45c7-ab29-fd400f0bfed5.' + props.index
        )}
        style={[styles.mainContainer, props.containerStyle]}>
        {props?.withLeftCheckBox && (
          <View style={[styles.checkboxContainer]}>
            <CheckBoxV2
              isActive={props.isSelected}
              isDisabled={props.isCheckboxDisabled}
              onClick={props.onPressCheckbox}
              color={
                props.isCheckboxDisabled
                  ? AppStylesV2.content_disabled
                  : AppStylesV2.border_action
              }
              size={20}
            />
          </View>
        )}
        {props.icon !== undefined && (
          <View
            {...getTestId(
              'View.0f35e6f5-3bdd-499b-8740-b885d4ab1d61.' + props.index
            )}
            style={[styles.iconContainer]}>
            <Avatar hitSlop={5} size={42} disabled={true} {...props.icon} />
          </View>
        )}
        <View
          {...getTestId(
            'View.ee7d7dc2-b367-4dd4-91b4-d66c95fec306.' + props.index
          )}
          style={[
            styles.textContainer,
            {borderBottomWidth: withBorderBottom === true ? 1 : 0},
          ]}>
          <View
            {...getTestId(
              'View.7c68583b-f554-4e2c-93e1-313ab86e2a68.' + props.index
            )}
            style={{flex: 1}}>
            <Text
              {...getTestId(
                'Text.c06eec32-711a-4563-863f-c6157b3485bd.' + props.index
              )}
              size={'14'}
              color={AppStylesV2.content_body}
              style={props.textStyle}
              {...textProps}>
              {props.text}
            </Text>
            {props.subText ? (
              typeof props.subText === 'string' ? (
                <Text
                  {...getTestId(
                    'Text.dc559caf-d469-41b1-a34c-c463a1fec3e8.' + props.index
                  )}
                  size={'12'}
                  color={AppStylesV2.primary}
                  style={[{marginTop: 2}, props.subTextStyle]}>
                  {props.subText}
                </Text>
              ) : (
                <Text
                  {...getTestId(
                    'Text.2da8e951-ed3d-4a5d-9d96-76b37866fe32.' + props.index
                  )}
                  size={'12'}
                  color={props.subText.color}
                  style={[{marginTop: 2}, props.subTextStyle]}>
                  {props.subText.text}
                </Text>
              )
            ) : null}
          </View>
          {getRightComponent()}
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
};
