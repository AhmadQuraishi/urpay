// @flow
import React from 'react';
import Text from '../TextV2';
import {View, TouchableOpacity} from 'react-native';
import {Avatar} from '../Avatar';
import styles from './style';
import {AmountCurrency} from '../AmountCurrency';
import Icon from '../IconsV2';
import getTestId from 'urpay/utils/getTestId';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

type Props = {
  onPress: () => void,
  label: string,
  icon: {
    type: string,
    name: string,
    size: number,
    bgColor?: string,
    color?: string,
  },
  secondaryIcon?: {
    name?: string,
    color?: string,
    borderColor?: string,
    type?: string,
  },
  bgColor?: string,
  contentColor?: string,
  labelSize?: string,
  textContainerStyle?: Object,
  mainText: string,
  subText: string,
  amount: {amount: string, currency: string},
  stackedCards: boolean,
  expendedIcon: boolean,
  textColor: string,
};

export const ListItemCard = ({labelSize = '12', icon = {}, ...props}: Props) => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  return (
    <TouchableOpacity
      {...getTestId(`contact-list-${props.index}`)}
      onPress={props.onPress}>
      <View
        {...getTestId(`View-container-contact-list-${props.index}`)}
        style={{alignItems: 'center'}}>
        <View
          {...getTestId(`View-sub-container-contact-list-${props.index}`)}
          style={[style.mainContainer, props.style, {width: '100%'}]}>
          <View
            {...getTestId(`sub-View-container-contact-list-${props.index}`)}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              flex: 3,
            }}>
            <Avatar
              type={icon?.type}
              name={icon?.name}
              size={42}
              bgColor={icon?.bgColor}
              color={icon?.color}
              secondaryIcon={{...props?.secondaryIcon}}
            />
            <View
              {...getTestId(
                `Text-contianer-View-container-contact-list-${props.index}`
              )}
              style={[
                {alignItems: 'flex-start',
                marginLeft: 8,
                flex: 1,},
              props?.textContainerStyle,
              ]}>
              <Text
                {...getTestId(`${props.index}-first-element`)}
                size={'16'}
                numberOfLines={1}
                ellipsizeMode={'tail'}
                style={{marginRight: 5}}
                color={
                  props?.textColor
                    ? props?.textColor
                    : AppStylesV2.content_heading
                }>
                {props.mainText}
              </Text>
              <Text
                {...getTestId(`sub-Text-contact-list-${props.index}`)}
                size={'12'}
                color={AppStylesV2.content_paragraph}>
                {props.subText}
              </Text>
            </View>
          </View>
          {props?.amount && (
            <View
              {...getTestId(
                `View-currency-container-contact-list-${props.index}`
              )}
              style={{
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'row',
                alignContent: 'center',
                flex: 1,
              }}>
              <AmountCurrency
                key={`AmountCurrency.${props.index}`}
                index={props.index}
                currency={props.amount?.currency}
                amount={props.amount?.amount}
                amountColor={props?.textColor}
                currencyColor={props?.textColor}
                currencyStyle={{marginBottom: 2}}
                amountSize={'18'}
                currencySize={'12'}
              />
              {props?.expendedIcon && (
                <Icon
                  name={props?.expendedIcon}
                  fill={AppStylesV2.content_heading}
                  width={20}
                  height={20}
                  style={{marginLeft: 10}}
                />
              )}
            </View>
          )}
        </View>
        {!props.isLast ? (
          <View
            style={{
              width: '100%',
              marginHorizontal: 50,
              borderBottomWidth: 1,
              borderBottomColor: AppStylesV2.border_default,
              marginTop: 0,
            }}
          />
        ) : null}
        {props.stackedCards && (
          <View
            style={[
              {
                height: 20,
                zIndex: -1,
                bottom: -8,
                position: 'absolute',
                backgroundColor: AppStylesV2.background_light,
                //padding: 16,
                width: '90%',
                borderBottomLeftRadius: 30,
                borderBottomRightRadius: 30,
                ...AppStylesV2.shadow(),
              },
            ]}
          />
        )}
      </View>
      {typeof props.children !== 'undefined' &&
        props.selectedId == props.itemId &&
        props.children}
    </TouchableOpacity>
  );
};
