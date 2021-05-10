// @flow
import * as React from 'react';
import {View, TouchableOpacity} from 'react-native';
import style from './style';
import Text from '../Text';
import {AppStyles} from '../../App.style';
import {Util} from '../../util';
import {CircleIconView} from '../CircleIconView';
import {RadioButton_Item} from '../inputFields/RadioButton/item';
import {CheckBox} from '../Checkbox';

type Props = {
    id: string,
    name: string,
    isSelected: boolean,
    secondRow: string,
    img?: string,
    onClick: (id: string)=>void,
  type?: string,
};
export const URPayContacts_Item = (props: Props) => {
    return (
        <TouchableOpacity onPress={props.onClick.bind(this, props.id)} style={style.item}>
            <CircleIconView type={props.img ? 'img' : 'text'} icon={props.img ? {name: props.img} : {color: '#fff'}}
                            size={40}
                            bg={Util.Functions.GetNameBgColor(props.name)}
                            label={props.name}/>
            <View style={style.item_name}>
                <Text size={5} numberOfLines={1} weight={'regular'} style={{color: AppStyles.base_color_1}}>
                    {props.name}
                </Text>
                {
                    props.secondRow ?
                        <Text size={3} weight={'light'} style={{color: AppStyles.base_color_5}}>
                            {props.secondRow}
                        </Text>
                        : null
                }
            </View>
          { props.type !="chat" &&
            <View style={style.item_leftIconsContainer}>
              <CheckBox isActive={props.isSelected} size={25} id={props.id}
                        onClick={props.onClick.bind(this, props.id)} />
            </View>
          }
        </TouchableOpacity>
    );
};
