// @flow
import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {Image, TouchableOpacity, View} from 'react-native';
import {useSelector} from 'react-redux';
import {Util} from 'urpay/utils';
import {Avatar} from '../../Avatar';
import IconV2 from '../../IconsV2';
import Tags from '../../TagsV2';
import TextV2 from '../../TextV2';
import styles from './style';
import getTestId from 'urpay/utils/getTestId';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

export type RestaurantCardProps = {
  distance?: string,
  title: string,
  subTitle: string,
  style?: any,
  navigateTo?: void,
  upperLeftImage?: string,
  backgroundImage: string,
  status?: string,
  hasOffer?: boolean,
  rate?: {
    show_rating?: boolean,
    rate_value?: number,
    rate_count?: number,
    rate_percent?: number,
  },
};

const defaultImage = require('../../../assets/img/defaultImgOption1.png');

export const ResturantCard = (props: RestaurantCardProps): * => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const {t, i18n} = useTranslation();
  const reduxState = useSelector((state) => state);

  // State to keep track of background image loading error
  const [backgroundImageError, setBackgroundImageError] = React.useState(false);

  const onItemOpen = () => {
    if (props.navigateTo) {
      props.navigateTo();
    }
  };

  return (
    <>
      <TouchableOpacity
        {...getTestId(`restaurant-${props?.index}`)}
        style={[style.mainContainer, props.style]}
        onPress={onItemOpen}>
        <Image
          style={style.fullWidthImg}
          source={
            !backgroundImageError && props.backgroundImage
              ? {uri: props.backgroundImage}
              : defaultImage
          }
          onError={() => setBackgroundImageError(true)}
        />
        {props.hasOffer ? (
          <Tags
            index={props?.index}
            style={style.offerTagStyle}
            text={t('foodPickup.offer', 'Offer')}
            textColor={AppStylesV2.solid_color_10}
            icon={'offer'}
            type={'orange'}
          />
        ) : null}
        <Tags
          index={props?.index}
          style={style.tagStyle}
          text={props.distance}
          icon={'Location'}
          type={'white'}
        />
        <View
          {...getTestId(`View-main-container-food-${props?.index}`)}
          style={style.bottomContainer}>
          <View
            {...getTestId(`View-sub-container-1-food-${props?.index}`)}
            style={{
              // width: '100%',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}>
            <View
              {...getTestId(`View-sub-container-avatar-food-${props?.index}`)}
              style={style.bottomRow}>
              {props.upperLeftImage ? (
                <Avatar
                  name={props?.upperLeftImage}
                  type={'img'}
                  size={42}
                  handleError={true}
                />
              ) : null}
              <View
                {...getTestId(`View-sub-container-food-${props?.index}`)}
                style={{marginLeft: 10}}>
                <TextV2
                  {...getTestId(`TextV2-food-${props?.index}`)}
                  weight={'regular'}
                  numberOfLines={1}
                  size={'16'}
                  color={AppStylesV2.content_heading}
                  style={style.name}>
                  {props.title}
                </TextV2>
                {props.rate?.show_rating && props.rate?.rate_count ? (
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      paddingTop: 5,
                      paddingRight: 5,
                    }}>
                    <IconV2
                      name={'filledStar'}
                      width={14}
                      height={13}
                      style={{marginRight: 3}}
                    />
                    <TextV2
                      {...getTestId(`TextV2-food-numb-${props?.index}`)}
                      color={AppStylesV2.primary}
                      size={'12'}>
                      {i18n.language === 'ar'
                        ? `(${props.rate?.rate_count}) ${
                            Math.round(props.rate?.rate_value * 10) / 10
                          }`
                        : `${Math.round(props.rate?.rate_value * 10) / 10} (${
                            props.rate?.rate_count
                          })`}
                    </TextV2>
                  </View>
                ) : null}

                <TextV2
                  {...getTestId(`TextV2-food-subtitle-${props?.index}`)}
                  weight={'light'}
                  numberOfLines={1}
                  size={'12'}
                  color={AppStylesV2.content_paragraph}
                  style={style.name}>
                  {props.subTitle}
                </TextV2>
              </View>
            </View>
            {props.status !== undefined ? (
              <View
                style={[
                  style.status,
                  {
                    backgroundColor: `rgba(${Util.Functions.HexToRgb(
                      props.status === true
                        ? AppStylesV2.background_positive
                        : AppStylesV2.background_negative
                    )},0.1)`,
                  },
                ]}>
                <TextV2
                  {...getTestId(`TextV2-food-status-${props?.index}`)}
                  size={'12'}
                  weight={'light'}
                  numberOfLines={1}
                  color={
                    props.status === true
                      ? AppStylesV2.content_positive
                      : AppStylesV2.content_negative
                  }>
                  {props.status === true
                    ? t(`foodPickup.open`)
                    : t(`foodPickup.closed`)}
                </TextV2>
              </View>
            ) : null}
          </View>
        </View>
      </TouchableOpacity>
    </>
  );
};
