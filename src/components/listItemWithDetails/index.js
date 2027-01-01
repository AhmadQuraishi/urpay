// @flow
import React from 'react';
import {View} from 'react-native';

import Text from '../TextV2';
import {Avatar} from '../Avatar';
import {AmountCurrency} from '../AmountCurrency';
import Card from '../CardV2';
import Tags from '../TagsV2';
import LabelValueV2 from '../LabelValueV2';
import {PageSpace} from 'urpay/components';
import Button from '../ButtonV2';
import {ViewStyle} from 'react-native/Libraries/StyleSheet/StyleSheet';

import style from './style';
import getTestId from 'urpay/utils/getTestId';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  key?: number,
  icon: {
    type: string,
    name: string,
    size: number,
    bgColor?: string,
    color?: string,
  },
  mainText: string,
  subText?: string,
  tag?: {
    text: string,
    icon: string,
    bgColor: string,
    iconColor: string,
    textColor: string,
  },
  topSectionAmount: {amount: string, currency: string},
  bottomSectionAmount: {amount: string, currency: string},
  detailsData: Array<{label: string, value: string}>,
  onPress?: () => {},
  buttons?: Array<{
    style?: any,
    icon?: any,
    label?: string,
    action?: () => void,
    iconFill?: string,
    disabled?: boolean,
  }>,
  amountContainerStyle?: ViewStyle,
  containerStyle?: ViewStyle,
  rightContainerStyle?: ViewStyle,
  withDetails?: boolean,
};

export const ListItemWithDetails = ({withDetails = true, icon = {
    name: 'Copy',
    type: 'icon',
    size: 42,
  }, ...props}: Props) => {
  const {AppStylesV2} = useTheme();
  return (
    <Card onPress={props.onPress} index={props.index}>
      <View
        {...getTestId(
          'View.ff4374d3-2428-4af9-9e19-08e04982d871.' + props.index
        )}
        style={[
          {
            flexDirection: 'row',
            borderBottomWidth: icon?.size < 50 ? 1 : null,
            borderColor: AppStylesV2.border_default,
          },
          props.containerStyle,
        ]}>
        <Avatar
          type={icon?.type}
          name={icon?.name}
          size={icon?.size}
          bgColor={icon?.bgColor || AppStylesV2.background_negative}
          color={icon?.color || AppStylesV2.content_inverted}
          {...icon}
        />
        <View
          {...getTestId(
            'View.Avatar.ff4374d3-2428-4af9-9e19-08e04982d871.' + props.index
          )}
          style={[
            style.topSectionTextContainer,
            icon?.size > 50
              ? {
                  borderBottomWidth: 1,
                  borderColor: AppStylesV2.border_default,
                }
              : null,
            props.rightContainerStyle,
          ]}>
          <View
            {...getTestId(
              'View.Avatar.ff4374d3-4af9-2428-9e19-08e04982d871.' + props.index
            )}
            style={{
              alignItems: 'flex-start',
              flex: 3,
            }}>
            <Text
              {...getTestId(
                'mainText.ff4374d3-2428-4af9-9e19-08e04982d871.' + props.index
              )}
              size={'16'}
              numberOfLines={1}
              ellipsizeMode={'tail'}
              style={{marginRight: 5}}
              color={AppStylesV2.content_heading}>
              {props.mainText}
            </Text>

            {props.tag?.text !== undefined && (
              <Tags
                index={props.index}
                style={{padding: 6, marginTop: 4}}
                text={props.tag?.text}
                textColor={props.tag?.textColor}
                icon={props.tag?.icon}
                iconColor={props.tag?.iconColor}
                bgColor={props.tag?.bgColor || AppStylesV2.background_negative}
              />
            )}
            {props.subText !== undefined && (
              <Text
                {...getTestId(
                  'subText.ff4374d3-2428-4af9-9e19-08e04982d871.' + props.index
                )}
                size={'12'}
                color={AppStylesV2.content_paragraph}
                style={{marginTop: 4}}>
                {props.subText}
              </Text>
            )}
          </View>
          {props?.topSectionAmount && (
            <View style={[style.amountContainer, props.amountContainerStyle]}>
              <AmountCurrency
                {...props}
                key={`AmountCurrency.${props.index}`}
                index={props.index}
                currency={props.topSectionAmount?.currency}
                amount={props.topSectionAmount?.amount}
                currencyStyle={{marginBottom: 2}}
                amountSize={'18'}
                currencySize={'12'}
              />
              {props.bottomRightText && (
                <Text
                  {...getTestId(
                    'Text.ff4374d3-2428-4af9-9e19-08e04982d871.' + props.index
                  )}
                  size={'12'}
                  numberOfLines={1}
                  ellipsizeMode={'tail'}
                  color={
                    props.bottomRightText?.color || AppStylesV2.content_inverted
                  }>
                  {props.bottomRightText?.text}
                </Text>
              )}
            </View>
          )}
        </View>
      </View>
      {withDetails && (
        <View style={style.bottomSectionContainer}>
          {props?.bottomSectionAmount && (
            <>
              <PageSpace size={14} />
              <AmountCurrency
                currencyColor={AppStylesV2.content_body}
                amountColor={AppStylesV2.content_body}
                key={`AmountCurrency.${props.index}`}
                index={`index_${props.index}`}
                currency={props.bottomSectionAmount?.currency}
                amount={props.bottomSectionAmount?.amount}
                currencyStyle={{marginBottom: 2}}
                amountSize={'24'}
                currencySize={'16'}
              />
            </>
          )}
          {props.detailsData && (
            <>
              <PageSpace size={14} />
              <LabelValueV2 index={props.index} data={props.detailsData} />
            </>
          )}
          {
            <View style={style.btnContainer}>
              {props.buttons &&
                props.buttons.map((btn, index) => {
                  return (
                    <Button
                      index={index}
                      size={'medium'}
                      type={index === 0 ? 'primary' : 'secondary'}
                      style={[{minWidth: '49%'}, btn?.style]}
                      icon={btn?.icon}
                      label={btn?.label}
                      action={btn?.action}
                      iconFill={btn?.iconFill}
                    />
                  );
                })}
            </View>
          }
        </View>
      )}
    </Card>
  );
};
