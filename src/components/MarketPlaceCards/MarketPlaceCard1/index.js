// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import Text from '../../TextV2';
import { View, TouchableOpacity, Image } from 'react-native';
import styles from './style';
import { AmountCurrency } from '../../AmountCurrency';
import Tags from '../../TagsV2';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { Avatar } from '../../Avatar';
import MaskedView from '@react-native-masked-view/masked-view';
import { SquircleView } from 'react-native-figma-squircle';
import Env from '../../../../env';
import { getStrapiToken } from 'urpay/redux/redux.selectors';
import { useTheme } from 'src/Theme/useTheme';
import { useStyle } from 'src/Theme/useStyle';

type Props = {
  onPress: () => void,
  title: string,
  subText: string,
  amount?: { amount: string, currency: string },
  backgroundImage: string,
  imageHeaders?: any,
  withSecure?: boolean,
  discount?: string,
  tags?: [{ text: string, icon: string, type: string }],
  style: Object,
  amountColumn: boolean,
  topRightIcon: { icon: string, action: () => {} },
  bottomRightIcon?: React.ReactNode,
  handleError?: boolean,
  customDefaultImage?: any,
  numberOfLines?: number,
  index: number,
};

const defaultImage = require('../../../assets/img/defaultImgOption1.png');

export const MarketPlaceCard1 = (props: Props) => {
  const { AppStylesV2 } = useTheme();
  const style = useStyle(styles);
  const strapiToken = useSelector(getStrapiToken);
  const { t } = useTranslation();
  const [imageError, setImageError] = React.useState(false);

  const secure = {
    strapi_token: JSON.stringify(strapiToken),
  };
  const headers = {
    // 'X-IBM-Client-Id': Env.XIBMCLIENT_ID,
  };

  return (
    <TouchableOpacity
      {...getTestId('TouchableOpacity.bd862c42-33ef-4200-90d1-27cbc46dfb37')}
      onPress={props.onPress}
      style={[
        style.mainContainer,
        props.amountColumn && { height: 306, aspectRatio: 0.93 },
        props.style,
      ]}
    >
      <SquircleView
        {...getTestId('SquircleView.d800d6bc-efad-4737-9bd6-0c632b31bf87')}
        squircleParams={AppStylesV2.squircleParams}
        style={{ flex: 1 }}
      >
        <MaskedView
          {...getTestId('MaskedView.4630554d-2f92-4e3b-80ae-1b988f958621')}
          maskElement={
            <SquircleView
              {...getTestId(
                'SquircleView.fb9080d2-fb13-424e-b5ee-b60d5e5b9424'
              )}
              squircleParams={{
                cornerSmoothing: 1,
                topLeftCornerRadius: AppStylesV2.border_radius,
                topRightCornerRadius: AppStylesV2.border_radius,
              }}
              style={style.squircleView}
            />
          }
        >
          <Image
            {...getTestId('Image.c695a2b9-f807-4d39-9bcc-b6665c75a5ad')}
            style={style.fullWidthImg}
            source={
              !imageError && props.backgroundImage
                ? {
                    uri: props.backgroundImage,
                    headers: {
                      ...(props.withSecure
                        ? { strapi_token: secure.strapi_token }
                        : {}),
                      ...(props.imageHeaders
                        ? { 'X-IBM-Client-Id': headers['X-IBM-Client-Id'] }
                        : {}),
                    },
                  }
                : props.customDefaultImage
                ? props.customDefaultImage
                : defaultImage
            }
            onError={() => {
              if (props.handleError) {
                setImageError(true);
              }
            }}
          />
        </MaskedView>
        {typeof props.tags !== 'undefined' &&
          props.tags.map((item, index) => {
            return (
              <Tags
                {...getTestId('Tags.5862bb3e-ddb4-4990-a8c1-dc0fa892c0b2')}
                key={`Tags${index}`}
                index={index}
                style={[
                  {
                    position: 'absolute',
                    top: 15,
                  },
                  index === 1 ? { right: 10 } : { left: 10 },
                ]}
                text={item.text}
                icon={item.icon}
                type={item.type}
              />
            );
          })}
        {props.topRightIcon && (
          <View
            {...getTestId('View.9f69a324-3ffd-4a9e-b01c-bf32fc1c6543')}
            style={[
              {
                position: 'absolute',
                top: 15,
                right: 10,
              },
            ]}
          >
            <Avatar
              onPress={props.topRightIcon?.action}
              type={'icon'}
              name={props.topRightIcon?.icon}
              size={34}
              bgColor={AppStylesV2.background_light}
              color={AppStylesV2.primary}
            />
          </View>
        )}

        <View
          {...getTestId('View.22715356-fd10-43e8-8f69-7696e1d545d5')}
          style={{
            padding: AppStylesV2.page_padding,
            justifyContent:
              props.discount === undefined ? 'space-evenly' : 'space-between',
            flex: 1,
            backgroundColor: AppStylesV2.background_light,
          }}
        >
          <View {...getTestId('View.730e1fb1-845f-4c6e-a936-5379aa5d1f38')}>
            <Text
              {...getTestId('Text.dab64c70-def2-4566-b7f0-9845a7d103d2')}
              color={AppStylesV2.content_heading}
              size={'16'}
              numberOfLines={props.numberOfLines || 1}
            >
              {props.title}
            </Text>
            <Text
              {...getTestId('Text.f9c110a1-9812-41fe-8e48-746c5f96dacf')}
              weight={'bold'}
              color={AppStylesV2.content_heading}
              size={'12'}
              style={{ marginTop: 4 }}
            >
              {props.subText}
            </Text>
          </View>
          <View
            {...getTestId('View.709e3cc5-821f-4e3e-beda-ae8c7d2e9cdd')}
            style={
              props.discount === undefined
                ? { marginTop: 20 }
                : props.amountColumn
                ? { marginTop: 12 }
                : {
                    flexDirection: 'row',
                    marginTop: 12,
                    alignItems: 'flex-end',
                  }
            }
          >
            <AmountCurrency
              {...getTestId(
                'AmountCurrency.03f2f38e-eef4-442c-9d02-658114a55514'
              )}
              index={props.index}
              amount={props.amount?.amount}
              currency={props.amount?.currency}
              amountColor={AppStylesV2.content_heading}
              currencyColor={AppStylesV2.content_heading}
              currencySize={'14'}
            />
            {props.discount && (
              <AmountCurrency
                {...getTestId(
                  'AmountCurrency.5820df78-67be-4f28-adaf-54a6dc04c77c'
                )}
                index={props.index}
                style={
                  props.amountColumn ? { marginTop: 4 } : { marginLeft: 8 }
                }
                amount={props.discount}
                amountSize={'16'}
                currencySize={'10'}
                currency={props.amount?.currency}
                amountColor={AppStylesV2.content_heading}
                currencyColor={AppStylesV2.content_heading}
                amountStyle={{ textDecorationLine: 'line-through' }}
                currencyStyle={{ textDecorationLine: 'line-through' }}
              />
            )}
            {props.bottomRightIcon && (
              <View
                style={[
                  {
                    position: 'absolute',
                    bottom: 0,
                    right: 0,
                  },
                ]}
              >
                {props.bottomRightIcon}
              </View>
            )}
          </View>
        </View>
      </SquircleView>
    </TouchableOpacity>
  );
};
