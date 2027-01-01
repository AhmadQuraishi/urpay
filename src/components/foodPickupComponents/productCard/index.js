// @flow
import * as React from 'react';
import {useState} from 'react';
import {useTranslation} from 'react-i18next';
import {Image, View} from 'react-native';
import {useSelector} from 'react-redux';
import {AmountCurrency} from '../../AmountCurrency';
import {Avatar} from '../../Avatar';
import Button from '../../ButtonV2';
import CardV2 from '../../CardV2';
import Icon from '../../IconsV2';
import Quantity from '../../InputFieldsV2/Quantity';
import {PageSpace} from '../../PageSpace/pageSpace';
import Tags from '../../TagsV2';
import {default as Text, default as TextV2} from '../../TextV2';
import styles from './style';

import {getStrapiToken} from 'urpay/redux/redux.selectors';
import IconsV2, {default as IconV2} from '../../IconsV2';
import StarRating from '../../NGO/StarRating';
import getTestId from 'urpay/utils/getTestId';
import Images from 'src/components/images';
import {Util} from 'src/util';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

export type ProductCardType = {
  type: number,
  img: any,
  title: string,
  subTitle: string,
  orderRate?: boolean,
  msg?: string,
  subTitleNumOfLines: number,
  rate?: {
    show_rating?: boolean,
    rate_value?: number,
    rate_count?: number,
    rate_percent?: number,
  },
  btn?: {
    label: string,
    action: () => {},
    icon: string,
    disabled?: boolean,
    loading?: boolean,
  },
  btnStyle?: any,
  darkTheme?: boolean,
  amount?: number | {amount: number, amountColor: string},
  specialPrice: any,
  offerMessage?: string,
  qtyComponent?: {
    qty: number,
    incrementItem?: () => {},
    decrementItem?: () => {},
    showLeftBtn?: boolean,
  },
  quantity?: number | {qty: number, bgColor: string, textColor: string},
  specialPriceColor: string,
  tags?: Array<{
    text: string,
    icon: string,
    type: string,
    bgColor: string,
    iconColor: string,
    textColor: string,
    textSize: string,
    iconSize: number,
    style: any,
  }>,
  topRightIcon?: string,
  topRightIconWithAction?: {
    iconName: string,
    action: any,
    iconBgColor?: string,
    iconColor?: string,
    iconStyle?: Object,
  },
  withShadow?: boolean,
  status?: boolean,
  withSecure?: boolean,
  imgHeaders?: any,
  hasImgHeader?: boolean,
  textImg?: {
    text: string,
    textColor?: string,
    textSize?: string,
    textWeight?: string,
    style?: any,
  },
  customIcon?: {name: string, width: number, height: number},
  hasOffer?: boolean,
  index: number,
  itemCheckout?: boolean,
  cartItem?: boolean,
  backgroundColor?: string,
  isCustomForTelecom?: boolean,
  withSpace?: Boolean,
};

const defaultImage = require('../../../assets/img/defaultImgOption1.png');

const ProductCardHolder = ({whiteSpace = true, isCustomForTelecom = false, ...props}: ProductCardType): * => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const {t, i18n} = useTranslation();
  const reduxState = useSelector((state) => state);

  const strapiToken = useSelector(getStrapiToken);
  const [backgroundImageError, setBackgroundImageError] = useState(false);

  const tagFontSize = 12;
  const lineHeight = tagFontSize * 1.2; // 120% of the font size

  const getAmountColor = () => {
    if (props.amount?.amountColor) {
      return props.amount?.amountColor;
    } else if (props.darkTheme) {
      return AppStylesV2.content_inverted;
    } else {
      return AppStylesV2.content_heading;
    }
  };
  const getQtyColor = () => {
    if (props.darkTheme) {
      return {
        bgColor: AppStylesV2.background_light,
        textColor: AppStylesV2.primary,
      };
    } else if (props.quantity?.bgColor) {
      return {
        bgColor: props.quantity?.bgColor,
        textColor: props.quantity?.textColor,
      };
    } else {
      return {
        bgColor: AppStylesV2.background_negative,
        textColor: AppStylesV2.content_inverted,
      };
    }
  };

  const getFirstRowComponent = () => {
    switch (props.type) {
      case 0:
      case 5:
      case 6:
      case 7:
        return (
          <View style={{flexDirection: 'row'}}>
            {typeof props.tags !== 'undefined' &&
              props.tags?.map?.((item, index) => {
                return (
                  <Tags
                    key={`Tags.Food.${index}`}
                    index={`${props.index}_${index}`}
                    text={item.text}
                    type={item.type}
                    bgColor={item.bgColor}
                    textSize={item.textSize}
                    textColor={item.textColor}
                    style={item.style}
                    icon={item.icon}
                    iconColor={item.iconColor}
                    iconSize={item.iconSize}
                  />
                );
              })}
          </View>
        );
      case 2:
        return props.quantity ? (
          <View
            {...getTestId(
              'View.b3973740-aa15-4c39-afc6-c180646c9cf3.' + props.index
            )}
            style={{
              width: 22,
              height: 22,
              borderRadius: 20,
              alignItems: 'center',
              justifyContent: 'center',
              marginLeft: 4,
              backgroundColor: props.quantity?.bgColor || getQtyColor().bgColor,
            }}>
            <TextV2
              {...getTestId(
                'TextV2.b3973740-aa15-4c39-afc6-c180646c9cf3.' + props.index
              )}
              size={'14'}
              color={props.quantity?.textColor || getQtyColor().textColor}
              weight={'light'}>
              {props.quantity?.qty || props.quantity}
            </TextV2>
          </View>
        ) : null;
      case 3:
        return (
          <View
            {...getTestId(
              'View.Icon.b3973740-aa15-4c39-afc6-c180646c9cf3.' + props.index
            )}
            style={{
              width: 20,
              height: 20,
              borderRadius: 20,
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <Icon
              name={props.topRightIcon}
              fill={AppStylesV2.content_inverted}
              height={10}
              width={10}
            />
          </View>
        );
      case 8:
        return (
          <Avatar
            testIDsKey={props.index}
            name={props.topRightIconWithAction?.iconName || 'WishList'}
            bgColor={
              props.topRightIconWithAction?.iconBgColor ||
              AppStylesV2.background_light
            }
            color={
              props.topRightIconWithAction?.iconColor || AppStylesV2.primary
            }
            type={'icon'}
            onPress={props.topRightIconWithAction?.action}
            size={34}
            iconStyle={props.topRightIconWithAction?.iconStyle}
          />
        );
      case 9:
        return (
          <View
            {...getTestId(
              'View.Text.b3973740-4c39-aa15-afc6-c180646c9cf3.' + props.index
            )}
            style={{
              width: props.status === true ? 42 : 50,
              height: 22,
              borderRadius: 100,
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor:
                props.status === true
                  ? AppStylesV2.new_background_color_11
                  : AppStylesV2.new_background_color_9,
              verticalPadding: 4,
              horizontalPadding: 6,
            }}>
            <Text
              {...getTestId(
                'View.Text.b3973740-aa15-afc6-4c39-c180646c9cf3.' + props.index
              )}
              size={`${tagFontSize}`}
              weight={'regular'}
              numberOfLines={1}
              color={
                props.status === true
                  ? AppStylesV2.content_positive
                  : AppStylesV2.content_negative
              }
              style={{
                letterSpacing: -0.6,
                lineHeight: lineHeight,
              }}>
              {props.status === true
                ? t('foodPickup.open')
                : t('foodPickup.closed')}
            </Text>
          </View>
        );
      case 11:
        return (
          <AmountCurrency
            key={`AmountCurrency.${props.index}`}
            index={props.index}
            amount={props.amount?.amount ?? props.amount}
            amountSize={'18'}
            amountColor={getAmountColor()}
            currencyColor={getAmountColor()}
            currency={t('general.sar')}
            currencySize={'12'}
            currencyStyle={{marginBottom: 2}}
          />
        );
      default:
        return null;
    }
  };
  const getThirdRowLeftComponent = () => {
    switch (props.type) {
      case 0:
      case 1:
      case 2:
      case 3:
      case 4:
      case 6:
      case 8:
      case 14:
        return (
          <View
            style={{
              alignItems: 'flex-start',
            }}>
            <AmountCurrency
              key={`AmountCurrency.${props.index}`}
              index={props.index}
              amount={
                props?.specialPrice !== null && props?.specialPrice >= 0
                  ? props?.specialPrice
                  : props?.amount?.amount
              }
              amountStyle={{
                top: props?.specialPrice != null ? 3 : 1,
              }}
              amountColor={getAmountColor()}
              currencyColor={getAmountColor()}
              currency={t('general.sar')}
              currencySize={isCustomForTelecom ? '12' : '14'}
              currencyStyle={{
                marginBottom:
                  props?.specialPrice != null && props?.specialPrice >= 0
                    ? 0
                    : 2,
              }}
            />
            {props?.bottomSubTitle && (
              <>
                <PageSpace size={4} />
                <TextV2
                  size="12"
                  color={AppStylesV2.content_paragraph}
                  weight={'light'}>
                  {props?.bottomSubTitle}
                </TextV2>
              </>
            )}
            {props?.specialPrice !== null && props?.specialPrice >= 0 && (
              <AmountCurrency
                key={`AmountCurrency.${props.index}`}
                index={props.index}
                currency={t('general.sar')}
                amount={props?.amount?.amount}
                amountStyle={{
                  textDecorationLine: 'line-through',
                  textDecorationStyle: 'solid',
                  top: 2,
                }}
                currencyStyle={{
                  textDecorationLine: 'line-through',
                  textDecorationStyle: 'solid',
                  marginBottom: -1,
                }}
                amountColor={
                  props.specialPriceColor
                    ? props.specialPriceColor
                    : AppStylesV2.content_paragraph
                }
                currencyColor={
                  props.specialPriceColor
                    ? props.specialPriceColor
                    : AppStylesV2.content_paragraph
                }
                amountSize={14}
                currencySize={10}
              />
            )}
          </View>
        );
      case 10:
        return (
          <View
            {...getTestId(`View.Amount.${props.index}`)}
            style={{
              alignItems: 'flex-start',
            }}>
            <AmountCurrency
              key={`AmountCurrency.${props.index}`}
              index={props.index}
              amount={
                props?.specialPrice !== null && props?.specialPrice >= 0
                  ? props?.specialPrice
                  : props?.amount?.amount
              }
              amountColor={getAmountColor()}
              currencyColor={getAmountColor()}
              currency={t('general.sar')}
              currencySize={'14'}
              currencyStyle={{
                marginBottom:
                  props?.specialPrice !== null && props?.specialPrice >= 0
                    ? 0
                    : 2,
              }}
              amountStyle={{
                top: 1,
              }}
            />
            {props?.specialPrice !== null && props?.specialPrice >= 0 && (
              <AmountCurrency
                key={`AmountCurrency.${props.index}`}
                index={props.index}
                currency={t('general.sar')}
                amount={props?.amount?.amount}
                amountStyle={{
                  textDecorationLine: 'line-through',
                  textDecorationStyle: 'solid',
                }}
                currencyStyle={{
                  textDecorationLine: 'line-through',
                  textDecorationStyle: 'solid',
                  marginBottom: 2,
                }}
                amountColor={AppStylesV2.content_paragraph}
                currencyColor={AppStylesV2.content_paragraph}
                amountSize={14}
                currencySize={10}
              />
            )}
          </View>
        );
      case 5:
      case 9:
      case 11:
        return (
          <View style={{flexDirection: 'row'}}>
            {typeof props.tags !== 'undefined' &&
              props.tags?.map?.((item, index) => {
                return (
                  //here
                  <Tags
                    key={`Tags.Food.${index}`}
                    index={`${props.index}_${index}`}
                    text={item.text}
                    type={item.type}
                    bgColor={item.bgColor}
                    textSize={'12'}
                    icon={item.icon}
                    iconColor={item.iconColor}
                    textColor={item.textColor}
                    style={[item.style, {marginRight: 4}]}
                    iconSize={item.iconSize}
                  />
                );
              })}
          </View>
        );
      case 19:
        return (
          <View
            style={{
              alignItems: 'flex-start',
            }}>
            <TextV2
              color={AppStylesV2.content_negative}
              size={'14'}
              style={{
                letterSpacing: -0.05,
                lineHeight: 16,
              }}>
              {props.msg}
            </TextV2>
          </View>
        );
      default:
        return null;
    }
  };
  const getThirdRowRightComponent = () => {
    switch (props.type) {
      case 0:
      case 4:
      case 8:
      case 5:
        return props.btn?.label ? (
          <Button
            index={props.index}
            size={'small'}
            action={props.btn?.action}
            label={props.btn?.label}
            containerStyle={{borderRadius: 10}}
            icon={props.btn?.icon}
            disabled={props.btn?.disabled}
            style={props.btnStyle ? props.btnStyle : {}}
            loading={props?.btn?.loading ?? props?.btn?.loading}
          />
        ) : null;
      case 7:
        return (
          <Button
            index={props.index}
            size={'small'}
            action={props.btn?.action}
            label={props.btn?.label}
            containerStyle={{borderRadius: 10}}
            style={[{width: '100%'}, props.btnStyle ? props.btnStyle : {}]}
            icon={props.btn?.icon}
          />
        );
      case 1:
      case 3:
        return (
          <View
            style={{
              justifyContent: 'flex-end',
              alignItems: 'flex-end',
            }}>
            {props.insufficientMsg && (
              <TextV2
                style={{
                  color: AppStylesV2.content_negative,
                  marginBottom: 4,
                  paddingRight: 5,
                }}
                size={'10'}>
                {props.insufficientMsg}
              </TextV2>
            )}
            <Quantity
              itemIndex={props.index}
              showLeftBtn={props.qtyComponent?.showLeftBtn}
              qty={props.qtyComponent?.qty}
              incrementItem={props.qtyComponent?.incrementItem}
              decrementItem={props.qtyComponent?.decrementItem}
            />
          </View>
        );
      case 2:
      case 10:
        return props?.hasOffer ? (
          <View>
            <Tags
              index={`${props.index}`}
              style={{}}
              text={props?.offerMessage}
              textColor={AppStylesV2.solid_color_10}
              icon={'offer'}
              type={'orange'}
            />
          </View>
        ) : null;
      case 14:
        return (
          <View
            style={{
              justifyContent: 'flex-end',
              alignItems: 'flex-end',
            }}>
            <TextV2
              style={{
                color: AppStylesV2.content_negative,
                marginBottom: 4,
                paddingRight: 5,
              }}
              size={'10'}>
              {props.insufficientMsg}
            </TextV2>
            <Quantity
              showLeftBtn={props.qtyComponent?.showLeftBtn}
              qty={props.qtyComponent?.qty}
              incrementItem={props.qtyComponent?.incrementItem}
              decrementItem={props.qtyComponent?.decrementItem}
            />
          </View>
        );
      default:
        return null;
    }
  };
  return (
    <CardV2
      index={props.index}
      onPress={props.onPress}
      withShadow={props.withShadow}
      style={[
        style.mainContainer,
        props.style,
        {
          paddingBottom: props.cartItem ? 0 : undefined,
          paddingTop: props.cartItem ? 8 : undefined,
        },
      ]}
      backgroundColor={
        props.darkTheme
          ? props.backgroundColor
            ? props.backgroundColor
            : AppStylesV2.background_light_10
          : AppStylesV2.background_light
      }>
      {!props.textImg && !props.customIcon ? (
        <Image
          style={[
            style.fullWidthImg,
            {
              opacity: props.type === 19 ? 0.6 : 1,
              borderRadius:
                props.itemCheckout || props.cartItem ? 16 : undefined,
              marginLeft: props.itemCheckout || props.cartItem ? 3 : undefined,
            },
            props.imgWidth && { width: props.imgWidth },
          ]}
          resizeMode={props?.resizeMode||undefined}
          source={
            !backgroundImageError && props.img
              ? {
                  uri: props.img,
                  headers:
                    props.withSecure === true
                      ? {
                          strapi_token: JSON.stringify(strapiToken),
                        }
                      : props.imgHeaders
                        ? props.imgHeaders
                        : {},
                }
              : defaultImage
          }
          onError={() => setBackgroundImageError(true)}
        />
      ) : props.customIcon ? (
        isCustomForTelecom ? (
          <Avatar
            name={props.customIcon.name}
            bgColor={props.customIcon.bgColor || AppStylesV2.background_light}
            size={props.customIcon.width}
            type={'icon'}
            disabled={true}
            style={{marginRight: AppStylesV2.page_padding}}
            {...props.icon}
          />
        ) : (
          <IconsV2
            width={props.customIcon.width || 85}
            height={props.customIcon.height || 100}
            name={props.customIcon.name}
            style={{
              backgroundColor:
                props.customIcon.bgColor || AppStylesV2.background_light,
            }}
          />
        )
      ) : (
        <View
          {...getTestId('View.textImg.text.' + props.index)}
          style={[
            style.fullWidthImg,
            props.textImg.style,
            {justifyContent: 'center', alignItems: 'center'},
          ]}>
          <TextV2
            size={props.textImg.textSize || '46'}
            color={props.textImg.textColor || AppStylesV2.primary}
            weight={props.textImg.textWeight || 'regular'}
            style={{textAlign: 'center'}}>
            {props.textImg.text}
          </TextV2>
        </View>
      )}
      <View
        {...getTestId('View.main.container.' + props.index)}
        style={{
          flex: 1,
          padding: 8,
          justifyContent: 'space-between',
        }}>
        <View
          {...getTestId('View.text.container.' + props.index)}
          style={[{flexDirection: 'row', alignItems: 'flex-start'}]}>
          <View
            {...getTestId('View.sub.text.container.' + props.index)}
            style={{
              width:
                props.type === 9 ||
                props.type === 8 ||
                props.type === 6 ||
                props.type === 11 ||
                props.type === 2
                  ? '75%'
                  : props.type === 0 && i18n.language === 'ar'
                    ? '60%'
                    : props.type === 0 && i18n.language === 'en'
                      ? '65%'
                      : 'auto',
              marginRight: props.type === 0 ? 5 : undefined,
            }}>
            <Text
              {...getTestId('Text.title' + props.index)}
              weight={'regular'}
              numberOfLines={1}
              size={'16'}
              color={
                props.darkTheme
                  ? AppStylesV2.content_inverted
                  : AppStylesV2.content_heading
              }
              style={{
                width: props.type === 6 || props.type === 2 ? '71%' : 'auto',
                opacity: props.type === 19 ? 0.3 : 1,
              }}>
              {props.title}
            </Text>
            {props.rate?.show_rating && props.rate?.rate_count ? (
              <View
                {...getTestId('View.rate.rate_count' + props.index)}
                style={{
                  flexDirection: 'row',
                  alignContent: 'center',
                  paddingTop: 5,
                }}>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                  }}>
                  <IconV2
                    name={'filledStar'}
                    width={14}
                    height={13}
                    style={{marginRight: 3}}
                  />
                  <TextV2
                    {...getTestId('TextV2.rate.rate_count' + props.index)}
                    color={AppStylesV2.primary}
                    size={'12'}
                    style={{}}>
                    {i18n.language === 'ar'
                      ? `(${props.rate?.rate_count}) ${
                          Math.round(props.rate?.rate_value * 10) / 10
                        }`
                      : `${Math.round(props.rate?.rate_value * 10) / 10} (${
                          props.rate?.rate_count
                        })`}
                  </TextV2>
                </View>
                <Text
                  weight={'regular'}
                  numberOfLines={1}
                  size={'12'}
                  color={AppStylesV2.content_paragraph}
                  style={[style.resType, {marginRight: 1}]}>
                  .
                </Text>
                <Text
                  {...getTestId('TextV2.subTitle' + props.index)}
                  weight={'regular'}
                  numberOfLines={
                    props.type === 9 || props.type === 8
                      ? 1
                      : props.subTitleNumOfLines
                        ? props.subTitleNumOfLines
                        : 3
                  }
                  size={'12'}
                  color={
                    props.darkTheme
                      ? AppStylesV2.background_light_60
                      : AppStylesV2.content_paragraph
                  }
                  style={{
                    width: '65%',
                  }}>
                  {props.subTitle}
                </Text>
              </View>
            ) : props.orderRate || props.orderRate === 0 ? (
              <StarRating
                initialRating={
                  props.orderRate ? props.orderRate?.rate : undefined
                }
                width={15}
                height={14}
                containerStyle={{paddingTop: 5}}
              />
            ) : (
              <Text
                {...getTestId('TextV2.subTitle.' + props.index)}
                weight={'regular'}
                numberOfLines={
                  props.type === 9 || props.type === 8
                    ? 1
                    : props.subTitleNumOfLines
                      ? props.subTitleNumOfLines
                      : 3
                }
                size={'12'}
                color={
                  props.darkTheme
                    ? AppStylesV2.background_light_60
                    : AppStylesV2.content_paragraph
                }
                style={{
                  width: 'auto',
                }}>
                {props.subTitle}
              </Text>
            )}
          </View>
          <View
            {...getTestId(
              'View.ca366fd0-acdf-a77827619-4f49-ae94a06.' + props.index
            )}
            style={{
              width: '33%',
              paddingLeft: props.itemCheckout ? 33 : undefined,
            }}>
            {getFirstRowComponent()}
          </View>
        </View>
        {props.withSpace === true || isCustomForTelecom ? null : (
          <PageSpace size={20} />
        )}
        <View
          style={[
            style.thirdRow,
            props.hasOffer
              ? {alignItems: 'center'}
              : isCustomForTelecom
                ? {alignItems: 'flex-end'}
                : null,
          ]}>
          {getThirdRowLeftComponent()}
          {getThirdRowRightComponent()}
        </View>
      </View>
    </CardV2>
  );
};
export const ProductCard = React.memo(ProductCardHolder);
