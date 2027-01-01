// @flow
import * as React from 'react';
import {View, TouchableOpacity} from 'react-native';
import styles from './style';
import Text from '../Text';
import {Util} from 'urpay/utils';
import {CircleIconView} from '../CircleIconView';
import {CheckBox} from '../Checkbox';
import getTestId from 'urpay/utils/getTestId';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  id: string,
  name: string,
  isSelected: boolean,
  secondRow: string,
  img?: string,
  onClick: (id: string) => void,
  type?: string,
};
export const URPayContacts_Item = (props: Props) => {
  const style = useStyle(styles);
  const {AppStylesV2} = useTheme();
  return (
    <TouchableOpacity
      {...getTestId(`URPayContacts_Item-${props.index}`)}
      onPress={props.onClick.bind(this, props.id)}
      style={style.item}>
      <CircleIconView
        type={props.img ? 'img' : 'text'}
        icon={
          props.img ? {name: props.img} : {color: AppStylesV2.background_light}
        }
        size={40}
        bg={Util.Functions.GetNameBgColor(props.name)}
        label={props.name}
      />
      <View style={style.item_name}>
        <Text
          size={5}
          numberOfLines={1}
          weight={'regular'}
          style={{color: AppStylesV2.content_heading}}>
          {props.name}
        </Text>
        {props.secondRow ? (
          <Text
            size={3}
            weight={'light'}
            style={{color: AppStylesV2.content_paragraph}}>
            {props.secondRow}
          </Text>
        ) : null}
      </View>
      {props.type != 'chat' && (
        <View style={style.item_leftIconsContainer}>
          <CheckBox
            style={{borderRadius: 25 / 2}}
            isActive={props.isSelected}
            size={25}
            id={props.id}
            onClick={props.onClick.bind(this, props.id)}
          />
        </View>
      )}
    </TouchableOpacity>
  );
};
