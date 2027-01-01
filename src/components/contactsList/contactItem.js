import React from 'react';
import {TouchableOpacity, View} from 'react-native';
import {Util} from 'urpay/utils';
import Text from '../TextV2';
import {Avatar, secondaryIconType} from '../Avatar';
import getTestId from 'urpay/utils/getTestId';
import languageUtil from 'urpay/utils/languageUtil';
import { useTheme } from 'src/Theme/useTheme';

type ContactsItemType = {
  item: {
    disabled?: boolean,
    isUrpay?: boolean,
    name?: {
      ar?: string,
      en?: string,
    },
    profilePicture?: string,
    iconName?: string,
    mobile?: string,
  },
};

export type contactItemType = {
  name?: {
    ar?: string,
    en?: string,
  },
  iconName?: string,
  mobile: string,
  value: string,
  profilePic?: string,
  isUrpay?: boolean,
  avatarSecondaryIconProps: secondaryIconType,
};

export const ContactsItem = (props: ContactsItemType) => {
  const {AppStylesV2} = useTheme()
  const {item} = props;
  const name = languageUtil.GetVariableTranslation(item?.name);
  const avatarType = item?.profilePicture
    ? 'img'
    : item?.iconName
    ? 'icon'
    : 'text';

  return (
    <TouchableOpacity
    {...getTestId(`contacts-${props?.item?.key}`)}
      disabled={item.disabled}
      onPress={props.onPress?.bind(this, item)}
      style={[
        item.disabled ? {opacity: 0.5} : undefined,
      ]}>
      <View {...getTestId(`View-contacts-number-${props?.item?.key}`)} style={[props.style, {flex: 1}]}>
        <View
        {...getTestId(`View-sub-contacts-number-${props?.item?.key}`)}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            paddingRight: props.rightPadding ?? 10,
          }}>
          <Avatar
            type={avatarType}
            name={item?.profilePicture || item?.iconName || name}
            size={42}
            bgColor={Util.Functions.GetNameBgColor(item?.name?.en)}
            color={AppStylesV2.content_inverted}
            disabled={true}
            secondaryIcon={
              item.isUrpay
                ? {
                    type: 'icon',
                    name: 'URPayLogoCircle',
                    borderColor: AppStylesV2.background_default,
                    height: 16,
                    width: 16,
                  }
                : null
            }
          />
          <View
           {...getTestId(`View-container-contacts-number-${props?.item?.key}`)}
            style={{
              alignItems: 'flex-start',
              borderBottomWidth: 1,
              borderColor: AppStylesV2.border_default,
              flex: 1,
              marginLeft: 8,
              paddingVertical: 16,
            }}>
            <Text
              {...getTestId(`Text-container-contacts-number-${props?.item?.key}`)}
              size={'16'}
              numberOfLines={1}
              ellipsizeMode={'tail'}
              style={{marginRight: 5}}
              color={AppStylesV2.content_heading}>
              {name || item?.mobile}
            </Text>
            {name ? (
              <Text {...getTestId(`contacts-number-${props?.item?.key}`)} size={'12'} color={AppStylesV2.content_paragraph}>
                {item?.mobile}
              </Text>
            ) : null}
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};
