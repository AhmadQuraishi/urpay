// @flow
import React from 'react';
import {ScrollView, View, TouchableOpacity, Image} from 'react-native';
import {useTranslation} from 'react-i18next';
import {Avatar} from '../Avatar';
import TextV2 from '../TextV2';
import style from './style';
import getTestId from 'src/util/getTestId';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  list: Array<[]>,
  onSelect: any,
  active: number,
  absolute_image_path_type?: boolean,
  numberOfLines?: number,
  categoryStyle: any,
};
export const Categories = (props: Props) => {
  const {AppStylesV2} = useTheme();
  const {i18n} = useTranslation();
  return (
    <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
      <View style={{flexDirection: 'row'}}>
        {props.list?.map((item, index) => (
          <TouchableOpacity
            {...getTestId(`Category-${index}`)}
            key={index}
            style={[props.categoryStyle, {marginHorizontal: 6}]}
            onPress={props.onSelect?.bind(this, item)}>
            {item?.absolute_image_path_type ? (
              <Image
                source={item?.image_path}
                style={{width: 56, height: 56}}
                resizeMode={'contain'}
              />
            ) : (
              <Avatar
                name={item?.image_path}
                type={'img'}
                size={56}
                handleError={true}
                imageHeaders={true}
                onPress={props.onSelect?.bind(this, item)}
              />
            )}
            <TextV2
              size={props.active === item.id ? '12' : '10'}
              weight={'regular'}
              color={AppStylesV2.content_heading}
              style={[
                props.active === item.id ? {letterSpacing: 0.05} : {},
                style.miniCardName,
              ]}
              numberOfLines={props.numberOfLines || 2}
              ellipsizeMode="tail">
              {props.pageId === 'digitalProduct'
                ? item?.name
                : i18n.language === 'ar'
                  ? item?.name_ar
                  : item?.name}
            </TextV2>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
};
