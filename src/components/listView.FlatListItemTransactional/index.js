/* eslint-disable react/no-unstable-nested-components */
// @flow
import * as React from 'react';
import {forwardRef, useImperativeHandle} from 'react';
import {StyleSheet, TouchableOpacity, View} from 'react-native';
import exStyle from './style';
import Icon from '../Icons';
import Text from '../../components/Text';
import Button from '../ButtonV2';
import {Amount} from '../Amount';
import {Util} from 'urpay/utils';
import {CircleIconView} from '../CircleIconView';
import {useTranslation} from 'react-i18next';
import {AmountCurrency} from '../AmountCurrency';
import {Avatar} from '../Avatar';
import getTestId from 'urpay/utils/getTestId';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

type Props = {
  index: number,
  id: string | number,
  iconType: 'img' | 'icon' | 'text',
  onPress?: (id: string) => void,
  isDisabled?: boolean,
  iconSettings: {
    bg: string,
    iconColor?: string,
    iconRation: number,
    withBorder?: boolean,
    size: number,
    preferMySizeValue?: boolean,
  },
  leftIcon: string, //this will be based on imgType
  withIconHeader: string, //to add headers in the image
  transactionType: string, //in constants
  firstRow: {
    leftValue: string,
    leftValueWithLineThrough: boolean,
    rightValue: {
      val: string,
      currency: string,
      withLineThrough: boolean,
      color: string,
    },
  },
  secRow: {
    leftValue: string,
    leftValueWithLineThrough: boolean,
    rightValue: String,
    rightValueWithLineThrough: boolean,
  },
  actions: Array<{
    label: string | ((rowIndex: number) => string),
    action: (rowIndex: number) => void,
    type: 'primary' | 'secondary' | 'tertiary' | 'quaternary',
  }>,
  children?: React.Node,
  onExpand: () => void,
  isURPay?: boolean,
  isKid?: boolean,
  associateNeededFlg?: boolean,
  amountAfterAssociation: boolean,
};
export const ListView_FlatListItemTransactional = forwardRef(
  ({iconSettings = {isURPay: false}, isDisabled = false, isKid = false, associateNeededFlg = false, ...props}: Props, ref) => {
    const {AppStylesV2} = useTheme();
    const styleV2 = useStyle(styles);
    const style = useStyle(exStyle);
    const [isCardOpen, setIsCardOpen] = React.useState(false);
    const {t} = useTranslation();

    const toggleCard = () => {
      Util.Functions.LayoutAnimation('easeInEaseOut');
      setIsCardOpen(!isCardOpen);
    };

    useImperativeHandle(ref, () => ({
      toggleCard: toggleCard,
    }));

    const getAmountStyle = () => {
      if (props.transactionType == 'DEFAULT') {
        if (props.firstRow?.rightValue?.color !== undefined) {
          return {color: props.firstRow.rightValue.color, textAlign: 'right'};
        } else {
          return {color: AppStylesV2.content_heading, textAlign: 'right'};
        }
      } else if (
        props.transactionType === Util.Constants.TRANSACTION_TYPES.DEBIT
      ) {
        return {color: AppStylesV2.content_negative, textAlign: 'right'};
      } else {
        return {color: AppStylesV2.content_positive, textAlign: 'right'};
      }
    };
    const setIcon = (txnType) => {
      if (txnType === Util.Constants.TRANSACTION_TYPES.DEBIT) {
        return 'Out';
      } else if (txnType === Util.Constants.TRANSACTION_TYPES.CREDIT) {
        return 'In';
      }
    };

    const setIconColor = (txnType) => {
      if (txnType === Util.Constants.TRANSACTION_TYPES.DEBIT) {
        return AppStylesV2.content_negative;
      } else if (txnType === Util.Constants.TRANSACTION_TYPES.CREDIT) {
        return AppStylesV2.content_positive;
      }
    };

    const onCardPressed = () => {
      if (typeof props.onPress === 'function') {
        props.onPress(props.id);
        return;
      }
      if (typeof props.children !== 'undefined') {
        toggleCard();
      }
      if (typeof props.onExpand === 'function') {
        props.onExpand();
      }
    };

    const returnTextStyle = (isWithThroughLine: boolean) => {
      if (isWithThroughLine) {
        return {
          textDecorationLine: 'line-through',
          textDecorationStyle: 'solid',
        };
      }
      return {};
    };

    const Cell = () => {
      return (
        <View {...getTestId(`View.Cell.${props.index}`)} style={style.cell}>
          <CircleIconView
            type={props.iconType}
            withBorder={props?.iconSettings?.withBorder}
            icon={{
              name: props.leftIcon,
              color:
                iconSettings.iconColor || AppStylesV2.content_inverted,
              // to avoid hardceded value passing an attribute
              // preferMySizeValue in iconSettings prop
              size: iconSettings.full
                ? 1
                : iconSettings.size
                  ? iconSettings.preferMySizeValue
                    ? iconSettings.size
                    : 0.5
                  : 0.8,
            }}
            withUrPayLogo={props.isURPay}
            withIconHeader={props.withIconHeader}
            size={40}
            labelStyle={returnTextStyle(
              props.firstRow.leftValueWithLineThrough
            )}
            label={props.firstRow.leftValue}
            bg={iconSettings.bg || AppStylesV2.background_negative}
            withSecure={true}
            // icon2={{
            //   name: setIcon(props.transactionType),
            //   color: setIconColor(props.transactionType),
            // }}
            // type2={'icon'}
          />
          <View
            {...getTestId(`View.Cell.inside.${props.index}`)}
            style={{flexDirection: 'column', flex: 1}}>
            <View style={[style.rowStyle]}>
              <Text
                {...getTestId(`main-firstRow-${props.index}`)}
                size={8}
                numberOfLines={1}
                weight={'light'}
                style={[
                  {
                    color: AppStylesV2.content_heading,
                    flex: 1,
                    marginStart: 8,
                  },
                  returnTextStyle(props.firstRow.leftValueWithLineThrough),
                ]}>
                {props.firstRow?.leftValue}
              </Text>
              {props.firstRow?.rightValue ? (
                <View>
                  {/* <Amount
                    key={`Amount.${props.index}`}
                    index={props.index}
                    isNumberBold={false}
                    currencyStyle={[
                      getAmountStyle(),
                      returnTextStyle(
                        props.firstRow.rightValue.withLineThrough,
                      ),
                    ]}
                    amountStyle={[
                      getAmountStyle(),
                      returnTextStyle(
                        props.firstRow.rightValue.withLineThrough,
                      ),
                    ]}
                    currency={`${
                      props.transactionType == 'DEFAULT'
                        ? ''
                        : props.transactionType ===
                            Util.Constants.TRANSACTION_TYPES.DEBIT
                          ? '-'
                          : '+'
                    } ${props.firstRow.rightValue.currency}`}
                    amount={props.firstRow.rightValue.val}
                    amountSize={6}
                    currencySize={1}
                  /> */}
                  <AmountCurrency
                    currency={t('general.sar')}
                    amount={`${
                      props.transactionType == 'DEFAULT'
                        ? ''
                        : props.transactionType ===
                            Util.Constants.TRANSACTION_TYPES.DEBIT
                          ? '-'
                          : '+'
                    }${props.firstRow.rightValue.val}`}
                    amountColor={
                      props.transactionType ===
                      Util.Constants.TRANSACTION_TYPES.DEBIT
                        ? AppStylesV2.content_negative
                        : AppStylesV2.content_positive
                    }
                    currencyColor={
                      props.transactionType ===
                      Util.Constants.TRANSACTION_TYPES.DEBIT
                        ? AppStylesV2.content_negative
                        : AppStylesV2.content_positive
                    }
                    currencyStyle={{marginBottom: 2}}
                    amountSize={'18'}
                    currencySize={'14'}
                  />
                </View>
              ) : null}
            </View>

            {props.secRow || props.secRow?.rightValue ? (
              <View
                style={[
                  style.rowStyle,
                  {marginBottom: props.actions?.length ? 10 : 0},
                ]}>
                {props.secRow ? (
                  <Text
                    {...getTestId(`second-secRow-${props.index}`)}
                    size={4}
                    numberOfLines={1}
                    weight={'light'}
                    style={[
                      {
                        color: AppStylesV2.content_paragraph,
                        flex: 1,
                        marginStart: 8,
                      },
                      returnTextStyle(props.secRow?.leftValueWithLineThrough),
                    ]}>
                    {props.secRow?.leftValue}
                  </Text>
                ) : null}
                {props.secRow?.rightValue ? (
                  <View style={{marginLeft: 'auto'}}>
                    <Text
                      {...getTestId(`date-secRow-${props.index}`)}
                      size={4}
                      numberOfLines={1}
                      weight={'light'}
                      style={[
                        {color: AppStylesV2.content_paragraph},
                        returnTextStyle(
                          props.secRow?.rightValueWithLineThrough
                        ),
                      ]}>
                      {props.secRow?.rightValue}
                    </Text>
                  </View>
                ) : null}
              </View>
            ) : null}
          </View>
        </View>
      );
    };

    const CellV2 = () => {
      return (
        <View
          {...getTestId(`View.CellV2.${props.index}`)}
          style={[styleV2.mainContainer, props.style, {width: '100%'}]}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              flex: 3,
            }}>
            {props.iconType && (
              <Avatar
                type={props.iconType}
                name={props.leftIcon || props.firstRow.leftValue}
                size={42}
                withSecure={props.iconType === 'img'}
                bgColor={
                  iconSettings.bg || AppStylesV2.background_negative
                }
                color={
                  iconSettings.iconColor || AppStylesV2.content_inverted
                }
                secondaryIcon={{...props?.secondaryIcon}}
              />
            )}
            <View
              {...getTestId(`View.Text.container.CellV2.${props.index}`)}
              style={{
                alignItems: 'flex-start',
                marginLeft: 8,
                flex: 1,
              }}>
              <Text
                {...getTestId(`Text.container.leftValue.CellV2.${props.index}`)}
                size={6}
                numberOfLines={1}
                ellipsizeMode={'tail'}
                style={{marginRight: 5}}
                color={
                  props?.textColor
                    ? props?.textColor
                    : AppStylesV2.content_heading
                }>
                {props.firstRow?.leftValue}
              </Text>
              <Text
                {...getTestId(`Text.container.CellV2.${props.index}`)}
                size={4}
                color={AppStylesV2.content_paragraph}>
                {props.secRow?.rightValue}
              </Text>
            </View>
          </View>
          <View
            {...getTestId(`Text.container.currency.CellV2.${props.index}`)}
            style={{
              alignItems: 'center',
              justifyContent: 'flex-end',
              flexDirection: 'row',
              alignContent: 'center',
              flex: 1,
            }}>
            <AmountCurrency
              key={`AmountCurrency.${props.index}`}
              index={props.index}
              currency={props.firstRow.rightValue.currency}
              amount={props.firstRow.rightValue.val}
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
        </View>
      );
    };

    return (
      <View
        {...getTestId(`View-Container-${props.index}`)}
        style={[
          isKid ? style.kidCard : style.card,
          {opacity: isDisabled === true ? 0.5 : 1},
        ]}>
        <View
          {...getTestId(`View-sub-Container-${props.index}`)}
          style={[
            style.item,
            {
              alignItems: 'center',
            },
          ]}>
          <TouchableOpacity
            {...getTestId(`transaction-${props.index}`)}
            disabled={isDisabled}
            style={style.item_name}
            onPress={onCardPressed}>
            {props.isDashboard ? <CellV2 /> : <Cell />}
            {props.actions?.length > 0 ? (
              <View
                {...getTestId(`transaction-View-${props.index}`)}
                style={{
                  flex: 1,
                  flexDirection: 'row',
                  alignItems: 'flex-end',
                }}>
                {props.actions?.length > 0 && (
                  <View
                    {...getTestId(`transaction-sub-View-${props.index}`)}
                    style={{flexDirection: 'row', flex: 1}}>
                    {props.actions.map((action, index) => {
                      return (
                        <Button
                          index={index}
                          label={action.label}
                          style={{
                            height: 30,
                            maxWidth: '40%',
                            marginLeft: index !== 0 ? 5 : 0,
                          }}
                          action={action.action}
                          type={action.type || 'primary'}
                        />
                      );
                    })}
                  </View>
                )}
              </View>
            ) : null}
            {props?.associateNeededFlg &&
            props.amountAfterAssociation === false ? (
              <View
                {...getTestId(`transaction-Update-View-${props.index}`)}
                style={{
                  position: 'absolute',
                  alignSelf: 'flex-end',
                  justifyContent: 'center',
                  alignItems: 'center',
                  top: 12,
                }}>
                <Text color={AppStylesV2.secondary_yellow} size={6}>
                  {t('Update.Button')}
                </Text>
              </View>
            ) : null}
          </TouchableOpacity>
        </View>
        {isCardOpen === true && props.children}
      </View>
    );
  }
);
const styles = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      alignItems: 'center',
      flexDirection: 'row',
      justifyContent: 'space-between',
      borderRadius: AppStylesV2.border_radius,
      backgroundColor: AppStylesV2.background_light,
    },
  });
