// @flow
import * as React from 'react';
import {View, TouchableOpacity} from 'react-native';
import {useTranslation} from 'react-i18next';
import Icon from '../Icons';
import Text from '../Text';
import {Util} from '../../util';
import {RadioButton_Item} from '../inputFields/RadioButton/item';
import {AppStyles} from '../../App.style';
import {CheckBox} from '../Checkbox';

type Props = {
    name: string,
    code:string,
    isSelected: boolean,
    onClick:any,
};
export const Countries_Item = (props: Props) => {
    const {t} = useTranslation();


    return (
        <TouchableOpacity onPress={props.onClick.bind(this,props.code)}
                          style={{
                              flexDirection: 'row',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              paddingVertical: 10,
                              borderBottomWidth: 1,
                              borderBottomColor: AppStyles.base_color_8,
                          }}>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
                <Text size={8} weight={'regular'} style={{marginLeft: 10}}>{props.name}</Text>
            </View>
            <CheckBox size={25} isActive={props.isSelected} onClick={props.onClick.bind(this, props.code)} id={props.code}/>
        </TouchableOpacity>
    );
};

Countries_Item.defaultProps = {
    isSelected: false,
};
