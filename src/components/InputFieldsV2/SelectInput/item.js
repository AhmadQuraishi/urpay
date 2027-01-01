// @flow
import * as React from 'react';
import {FlatList, Image, TextInput, TouchableOpacity, View} from 'react-native';
import CountriesISO from 'country-iso-3-to-2';
// import style from './style';
import Icon from '../../Icons';
import Text from '../../TextV2';
import {useTranslation} from 'react-i18next';
import {Radio_Button} from '../RadioButton/radioButton';
import IconV2 from '../../IconsV2';
import {Avatar} from '../../Avatar';
import getTestId from 'urpay/utils/getTestId';
import {useTheme} from 'src/Theme/useTheme';
import languageUtil from 'src/util/languageUtil';

type Props = {
  item: Object,
  onSelect(): void,
  withIcon?: boolean,
  iconWithBorder?: boolean,
  withBorderBottom?: boolean,
  withRadio?: boolean,
  isCountryList?: boolean,
  iconType?: 'img' | 'icon' | 'flag',
};

export const SelectInput_PageItem = (props: Props) => {
  const {AppStylesV2} = useTheme();
  const {item, withBorderBottom = true} = props;

  if (props.withIcon || props.isCountryList) {
    const label = props.isCountryList
      ? languageUtil.GetCountryValue(item.value, item.label)
      : item.label;
    return (
      <TouchableOpacity
        {...getTestId(`search-item-${props.index}`)}
        onPress={props.onSelect.bind(this, item.value)}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
          }}>
          <View
            style={{
              borderRadius: 30,
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
              borderColor: AppStylesV2.content_paragraph,
              borderWidth: props.iconWithBorder ? 2 : 0,
              //marginRight: 8,
            }}>
            {props.isCountryList || props.iconType === 'flag' ? (
              <IconV2
                name={`flags#${
                  item.value?.length === 2
                    ? CountriesISO(item.value)
                    : item.value
                }`}
                width={22}
                height={22}
              />
            ) : props.iconType === 'icon' ? (
              <Avatar
                color={item.iconColor ?? AppStylesV2.content_inverted}
                size={42}
                type={'icon'}
                bgColor={item.bgColor}
                name={item.icon}
                disabled={true}
              />
            ) : (
              <View>
                <Image
                  source={{
                    uri: item.img,
                  }}
                  style={{
                    width: 42,
                    height: 42,
                    padding: 10,
                    borderRadius: 50,
                    borderWidth: 1,
                    borderColor: item.imgBorderColor,
                  }}
                  resizeMode={'cover'}
                />
              </View>
            )}
          </View>
          <View
            style={{
              borderBottomWidth: withBorderBottom ? 0.25 : 0,
              borderBottomColor: AppStylesV2.border_dark,
              flexDirection: 'row',
              flex: 1,
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingVertical: props.withRadio ? 16 : 26,
              marginLeft: 8,
            }}>
            <Text
              size={'14'}
              weight={'light'}
              color={AppStylesV2.content_heading}>
              {label}
            </Text>
            {props.withRadio && (
              <Radio_Button
                isSelected={props.isSelected}
                onPress={props.onSelect.bind(this, item.value)}
              />
            )}
          </View>
        </View>
      </TouchableOpacity>
    );
  } else {
    return (
      <TouchableOpacity
        {...getTestId(`search-item-${props.index}`)}
        //style={style.itemContainer}
        onPress={props.onSelect.bind(this, item.value)}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            borderBottomWidth: 0.25,
            borderBottomColor: AppStylesV2.border_dark,
            paddingTop: 24,
            paddingBottom: 16,
            paddingHorizontal: 0,
          }}>
          {props.isCityCards && (
            <View style={{marginHorizontal: 8}}>
              <Radio_Button
                isSelected={props.isSelected}
                onPress={props.onSelect.bind(this, item.value)}
              />
            </View>
          )}
          <View
            style={{
              flexDirection: 'row',
              flex: 1,
              justifyContent: 'space-between',
              alignItems: 'center',
            }}>
            <Text size={'14'} color={AppStylesV2.content_heading}>
              {item.label}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  }
};
