import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import Text from '../../TextV2';
import { View, TouchableOpacity } from 'react-native';
import styles from './style';
import { useSelector } from 'react-redux';
import { Util } from 'urpay/utils';
import { Avatar } from '../../Avatar';
import { getStrapiToken } from 'urpay/redux/redux.selectors';
import FastImage from 'react-native-fast-image';
import { useTheme } from 'src/Theme/useTheme';
import { useStyle } from 'src/Theme/useStyle';
type Props = {
  onPress: () => void,
  title: string,
  subText: string,
  headerText?: string,
  hasOverlay?: boolean,
  backgroundImage: string,
  imgIcon?: { type: string, bgColor: string, name: string, color?: string },
};
export const MarketPlaceCard3 = (props: Props) => {
  const { AppStylesV2 } = useTheme();
  const style = useStyle(styles);
  const strapiToken = useSelector(getStrapiToken);
  const isDiscount = props.headerText?.toLowerCase().includes('off');

  return (
    <TouchableOpacity
      {...getTestId(
        'TouchableOpacity.5d017f59-07ca-4918-9e44-184a68ed2f88.' + props.index
      )}
      onPress={props.onPress}
      activeOpacity={1}
      style={[
        {
          width: Util.Functions.GetDeviceDimensions().width * 0.65,
          minHeight: 200,
          backgroundColor: AppStylesV2.background_light,
          borderRadius: AppStylesV2.border_radius,
          borderTopLeftRadius: AppStylesV2.border_radius_sharp,
          overflow: 'hidden',
          ...AppStylesV2.shadow(),
          marginBottom: 4,
          shadowRadius: 4,
        },
      ]}
    >
      <View
        {...getTestId(
          'View.1f6570cc-034b-49f9-ab73-9d7ff6ac5dcf.' + props.index
        )}
        style={
          {
            // overflow: 'hidden',
            // borderTopRightRadius: 20,
            // borderTopLeftRadius: 20
          }
        }
      >
        {props.backgroundImage ? (
          <>
            {props.hasOverlay && (
              <View
                {...getTestId(
                  'View.c6262175-924a-4850-b7d5-9f73c9a14f45.' + props.index
                )}
                style={{
                  position: 'absolute',
                  width: '100%',
                  height: '100%',
                  zIndex: 1,
                  backgroundColor: AppStylesV2.background_dark,
                }}
              />
            )}
            <FastImage
              {...getTestId(
                'FastImage.f59d9fec-bb5c-4746-ad61-ae26886f3481.' + props.index
              )}
              style={style.fullWidthImg}
              source={{
                uri: props.backgroundImage,
                headers: {
                  strapi_token: JSON.stringify(strapiToken),
                },
              }}
            />
            {props.headerText && (
              <Text
                {...getTestId(
                  'Text.aaa1ff1d-ca01-4a7b-8277-2d37803a0ddc.' + props.index
                )}
                size={isDiscount ? '46' : 30}
                weight={'bold'}
                color={AppStylesV2.content_heading}
                style={{
                  position: 'absolute',
                  bottom: 4,
                  zIndex: 2,
                  left: 10,
                }}
              >
                {props.headerText.replace(' Off', '')}
                {isDiscount && (
                  <Text
                    {...getTestId(
                      'Text.d38cb434-ad2c-49fc-b234-bf432254f7e9.' + props.index
                    )}
                    size={20}
                    color={AppStylesV2.content_body}
                  >
                    % OFF
                  </Text>
                )}
              </Text>
            )}
          </>
        ) : null}
      </View>
      {props.imgIcon?.name !== undefined && (
        <View
          {...getTestId(
            'View.95c3076d-f1e0-40bc-8020-72ce5b0d2e4d.' + props.index
          )}
          style={[
            {
              position: 'absolute',
              top: 15,
              right: 10,
            },
          ]}
        >
          <Avatar
            type={props.imgIcon?.type}
            name={props.imgIcon?.name}
            size={42}
            bgColor={props.imgIcon?.bgColor}
            color={props.imgIcon?.color}
          />
        </View>
      )}
      <View
        {...getTestId(
          'View.a3a08c67-e52c-4ae8-893d-b55d3b6a629c.' + props.index
        )}
        style={{
          padding: AppStylesV2.page_padding,
        }}
      >
        <Text
          {...getTestId(
            'Text.d888c8a1-5730-4ad8-abd4-e377e5522b3e.' + props.index
          )}
          color={AppStylesV2.content_body}
          size={'16'}
        >
          {props.title}
        </Text>
        <Text
          {...getTestId(
            'Text.9cb73f3c-3c8b-40cf-bfcc-e86fdc741678.' + props.index
          )}
          color={AppStylesV2.content_body}
          size={'14'}
          weight={'light'}
          style={{ marginTop: 4 }}
          numberOfLines={1}
        >
          {props.subText}
        </Text>
      </View>
    </TouchableOpacity>
  );
};
