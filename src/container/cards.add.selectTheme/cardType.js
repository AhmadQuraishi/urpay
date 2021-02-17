// @flow
import * as React from 'react';
import {View, TouchableOpacity} from 'react-native';
import style from './style';
import Icon from '../../components/Icons';
import Text from '../../components/Text';
import {AppStyles} from '../../App.style';

type Props = {};
export const CardsList_CardsType = (props: Props) => {
    const [selectedItem, setSelectedItem] = React.useState('digital');

    const onItemPressed = (id: string) => {
        setSelectedItem(id);
    };

    const selectionItemRender = (id: string, label: string, icon: string) => {
        return (
            <TouchableOpacity onPress={onItemPressed.bind(this, id)}
                              style={[
                                  style.cardType_selectItem_container,
                                  selectedItem === id ? {backgroundColor: AppStyles.primary_color_2} : null,
                              ]}>
                <Icon name={icon} width={50} height={50}
                      fill={selectedItem === id ? AppStyles.base_color_10 : AppStyles.base_color_2}/>
                <Text size={4}
                      style={[{marginTop: 5}, selectedItem === id ? {color: AppStyles.base_color_10} : null]}>{label}</Text>
            </TouchableOpacity>
        );
    };
    return (
        <View style={{flexDirection: 'row'}}>
            {selectionItemRender('digital', 'Digital', 'DigitalCard')}
            {selectionItemRender('plastic', 'Plastic', 'PlasticCard')}
        </View>
    );
};
