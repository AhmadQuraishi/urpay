// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {Image, TouchableOpacity, View} from 'react-native';
import style from './style';

import {Util} from 'urpay/utils';
import {ActionSheet} from '../ActionSheet';
import {getStrapiToken} from 'urpay/redux/redux.selectors';
import {useSelector} from 'react-redux';
import {useTheme} from 'src/Theme/useTheme';

import IconsV2 from '../IconsV2';
import Text from '../TextV2/TextV2';

type Props = {
  type: 'icon' | 'text' | 'img',
  size: number,
  withBorder?: boolean,
  borderColor?: String,
  bg?: string,
  icon?: {name: string, color?: string, size?: number},
  label?: string,
  labelStyle?: any,
  withShadow?: boolean,
  style?: any,
  type2?: 'icon' | 'text' | 'img',
  icon2?: {
    name: string,
    color?: string,
    bottom: number,
    right: number,
    borderWidth: number,
    borderColor: string,
  },
  size2?: number,
  label2?: string,
  bg2?: string,
  onPress?: () => void,
  withEdit?: boolean,
  withSecure?: boolean,
  withIconHeader?: string, //header for
  ImageCover?: string,
  withUrPayLogo: boolean,
  ratio?: number,
  ratio2?: number,
  type3?: 'icon' | 'text' | 'img',
  icon3?: {name: string, color?: string},
  label3?: string,
  bg3?: string,
  actionsList?: any,
  forceRefresh?: boolean,
  borderWidth?: number,
  //   bg2={"purple"}
  editIcon?: {
    name: string,
    color: string,
    width: number,
    height: number,
    backgroundColor: string,
  },
};
export const CircleIconView = React.memo(
  ({forceRefresh = false, withBorder = false, ratio = 0.8, ratio2 = 2, size = 0.8, actionsList = undefined, labelStyle = {}, withUrPayLogo = false, ...props}: Props): any => {
    const {AppStylesV2} = useTheme();
    const strapiToken = useSelector(getStrapiToken);
    const actionSheetRef = React.useRef();

    const getIconSize = () => {
      if (props.type === 'icon') {
        return (
          size *
          (props.icon?.size !== undefined ? Number(props.icon?.size) : ratio)
        );
      } else {
        return size * ratio2;
      }
    };
    const getIconSize2 = () => {
      if (props.type2 === 'icon') {
        return (size * ratio) / 10;
      } else {
        return (size * ratio2) / 10;
      }
    };

    return (
      <TouchableOpacity
        {...getTestId('TouchableOpacity.df392934-f723-4694-a9f5-35841c3775c9')}
        onPress={
          actionsList === undefined
            ? props.onPress
            : () => actionSheetRef.current.openMenue()
        }
        disabled={typeof props.onPress !== 'function'}
        style={[
          style.mainContainer,
          {
            width: size,
            height: size,
            shadowColor: props.bg
              ? props.bg === AppStylesV2.background_light ||
                props.bg === AppStylesV2.background_light
                ? AppStylesV2.background_dark
                : props.bg
              : AppStylesV2.background_dark,
            shadowOpacity: props.withShadow === true ? 0.2 : 0,
          },
          props.style,
        ]}>
        <View
          {...getTestId('View.2b32e7f7-a1f0-4e25-99c1-942ee6438c51')}
          style={[
            style.insideContainer,
            {
              width: size,
              height: size,
              borderRadius: size / 2,
              backgroundColor: props.bg,
              borderWidth:
                withBorder === true ? props.borderWidth ?? 3 : 0,
              borderColor:
                withBorder === true
                  ? props?.borderColor
                    ? props?.borderColor
                    : AppStylesV2.border_default
                  : null,
            },
          ]}>
          {props.type === 'img' ? (
            <Image
              {...getTestId('Image.a59b8ab6-0df8-4e0e-8987-6bd5e550ad21')}
              source={{
                uri: props.icon?.name,
                headers:
                  props.withSecure === true
                    ? {
                        strapi_token: JSON.stringify(strapiToken),
                      }
                    : props.withIconHeader
                      ? props.withIconHeader
                      : {},
              }}
              style={{width: '100%', height: '100%'}}
              resizeMode={props.ImageCover}
            />
          ) : (
            <>
              {props.icon?.name ? (
                <IconsV2
                  {...getTestId('Icon.2ce100a2-6474-4a84-acdd-5d71a13a595a')}
                  name={
                    props.icon.name === 'Visa' ? 'VisaLogo-02' : props.icon.name
                  }
                  fill={props.icon.color ?? 'none'}
                  width={getIconSize()}
                  height={getIconSize()}
                  style={{
                    position: props.type === 'text' ? 'absolute' : 'relative',
                  }}
                />
              ) : null}
              {props.type === 'text' && (
                <Text
                  {...getTestId('Text.763bf8db-f2bd-40b7-a8a5-7e2881610ff3')}
                  size={size * 0.35}
                  weight={'bold'}
                  style={[{color: props.icon?.color}, labelStyle]}>
                  {Util.Functions.GetCharsFromString(props.label || '---')}
                </Text>
              )}
            </>
          )}
        </View>
        {props.withEdit && (
          <View
            {...getTestId('View.ba7a2474-b21b-4f74-940c-375345650e8e')}
            style={[
              style.editIcon,
              {
                backgroundColor:
                  props.editIcon?.backgroundColor ??
                  AppStylesV2.background_light,
              },
            ]}>
            {console.log('props.editIcon', props.editIcon)}
            {actionsList !== undefined ? (
              <ActionSheet
                {...getTestId(
                  'ActionSheet.3c9f34ca-b337-4a01-8df2-5d598461fc69'
                )}
                ref={actionSheetRef}
                type={'android'}
                icon={'Edit'}
                iconColor={AppStylesV2.secondary_yellow}
                iconWidth={16}
                actions={actionsList}
              />
            ) : (
              <IconsV2
                {...getTestId('IconsV2.c4cd551c-4db5-4dcb-aebc-ec77f4aebe95')}
                name={props.editIcon?.name ?? 'Edit'}
                height={props.editIcon?.height ?? 16}
                width={props.editIcon?.width ?? 16}
                fill={props.editIcon?.color ?? AppStylesV2.secondary_yellow}
              />
            )}
          </View>
        )}

        <View
          {...getTestId('View.6b61c4f0-96d3-4622-a289-c7fd7ee13f56')}
          style={[
            style.insideContainer,
            {
              width: withUrPayLogo
                ? 72 / 3
                : (props.size2 || size) / 3,
              height: withUrPayLogo
                ? 72 / 3
                : (props.size2 || size) / 3,
              borderRadius: withUrPayLogo
                ? 72 / 6
                : (props.size2 || size) * 0.5,
              backgroundColor: withUrPayLogo
                ? AppStylesV2.background_action
                : props.bg2,
              borderWidth: props.icon2?.borderWidth,
              borderColor:
                props.icon2?.borderColor || AppStylesV2.border_default,
              position: 'absolute',
              bottom: props.icon2?.bottom || -5,
              right: props.icon2?.right || -4,
            },
          ]}>
          {props.type2 === 'img' ? (
            <Image
              {...getTestId('Image.b981872b-becf-4d8e-b63f-a59861931cdd')}
              source={{uri: props.icon2?.name}}
              style={{width: '100%', height: '100%'}}
            />
          ) : (
            <>
              {props.icon2?.name ? (
                <IconsV2
                  {...getTestId('Icon.83968165-5868-4638-97c7-2500986a0183')}
                  name={props.icon2.name}
                  fill={props.icon2.color}
                  width={getIconSize2()}
                  height={getIconSize2()}
                  style={{
                    position: props.type2 === 'text' ? 'absolute' : 'relative',
                  }}
                />
              ) : null}
              {withUrPayLogo && (
                <IconsV2
                  {...getTestId('Icon.0f4b3ccd-3878-4b86-ae53-e84eeda6b8cf')}
                  name={'URPayLogoPic'}
                  fill={AppStylesV2.content_inverted}
                  width={72 / 5}
                  height={72 / 5}
                  style={{
                    position: 'relative',
                  }}
                />
              )}
              {props.type2 === 'text' && (
                <Text
                  {...getTestId('Text.be46895b-f22b-4577-ba7b-dcf71386851b')}
                  size={size * 0.2 * 0.03}
                  weight={'bold'}
                  style={{color: props.icon2?.color}}>
                  {Util.Functions.GetCharsFromString(props.label2 || '---')}
                </Text>
              )}
            </>
          )}
        </View>

        <View
          {...getTestId('View.1be2e034-1c12-496c-9548-e135079761de')}
          style={[
            style.insideContainer,
            {
              width: size / 3,
              height: size / 3,
              borderRadius: size / 6,
              backgroundColor: props.bg3,
              position: 'absolute',
              top: 0,
              right: 0,
            },
          ]}>
          {props.type3 === 'img' ? (
            <Image
              {...getTestId('Image.8abd2dfa-d2ae-417c-9aaa-61f8a343d651')}
              source={{uri: props.icon3?.name}}
              style={{width: '100%', height: '100%'}}
            />
          ) : (
            <>
              {props.icon3?.name ? (
                <IconsV2
                  {...getTestId('Icon.bcbcf825-8d1e-4cb7-ad82-34589a2d9759')}
                  name={props.icon3.name}
                  fill={props.icon3.color}
                  width={getIconSize2()}
                  height={getIconSize2()}
                  style={{
                    position: props.type3 === 'text' ? 'absolute' : 'relative',
                  }}
                />
              ) : null}
              {props.type3 === 'text' && (
                <Text
                  {...getTestId('Text.607d77f9-de2f-47ec-b823-b45e6200dad9')}
                  size={getIconSize2() * 0.4}
                  weight={'bold'}
                  style={{color: props.icon3?.color}}>
                  {Util.Functions.GetCharsFromString(props.label3 || '---')}
                </Text>
              )}
            </>
          )}
        </View>
      </TouchableOpacity>
    );
  },
  (prev, next) =>
    prev?.icon?.name === next?.icon?.name && prev?.label === next?.label
);
