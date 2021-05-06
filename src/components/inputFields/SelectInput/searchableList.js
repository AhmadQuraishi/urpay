// @flow
import * as React from 'react';
import {FlatList, Modal, SafeAreaView, TextInput, TouchableOpacity, View} from 'react-native';
import i18n from '../../../i18next/i18n';
import {AppStyles} from '../../../App.style';
import {AppHeader} from '../../AppHeader';
import style from './searchableList.style';
import Icon from '../../Icons';
import Text from '../../Text';
import {useTranslation} from 'react-i18next';
import {SendMoney_Item} from '../../Pages.ContactsList/item';
import API from '../../../api';
import {Util} from '../../../util';
import _ from 'lodash';

type Props = {
    title: string,
    visible: boolean,
    description: string,
    placeholder: string,
    onClose(): void,
    onSelect(listValue: string): void,
    list: { label: string, value: string }[];
};
export const SelectInput_Searchable = (props: Props) => {
    const {t} = useTranslation();
    const [filteredList, setFilteredList] = React.useState(props.list);

    React.useEffect(() => {
        return (() => {
            setFilteredList(props.list);
        });
    }, []);

    React.useEffect(() => {
        setFilteredList(props.list);
    }, [props.list]);

    const onSearch = (value) => {
        if (!value || !props.list.length) {
            setFilteredList(props.list);
            return;
        }

        const result = _.filter(props.list, (listItem) => {
            const filterReg = new RegExp(`${value.replace(/[^a-zA-Z0-9 ]/g, '').toLowerCase()}`);
            return (filterReg.test(listItem.label?.toLowerCase()));
        });

        setFilteredList(result);
    };


    const renderItem = ({item}) => {
        return (
            <TouchableOpacity style={style.itemContainer} onPress={props.onSelect.bind(this, item.value)}>
                <Text size={4} weight={'regular'}>
                    {item.label}
                </Text>
            </TouchableOpacity>
        );
    };

    return (
        <Modal visible={props.visible} animationType={'slide'}>
            <View style={{flex: 1}}>
                <AppHeader headerText={props.title}
                           statusBarColor={AppStyles.primary_color_2}
                           leftIcon={{icon: 'Cancel', action: props.onClose}}/>
                <View style={style.searchContainer}>
                    <Icon name={'Search'} width={25} height={25} fill={AppStyles.base_color_5}
                          style={style.searchIcons}/>
                    <TextInput onChangeText={onSearch} style={style.searchInput}
                               placeholder={props.placeholder} placeholderTextColor={AppStyles.base_color_4}/>
                </View>
                <SafeAreaView style={{flex: 1}}>
                    <FlatList
                        data={filteredList}
                        renderItem={renderItem}
                        keyExtractor={item => item.value}
                    />
                </SafeAreaView>
            </View>
        </Modal>
    );
};

SelectInput_Searchable.defaultProps = {
    placeholder: i18n.t('general.messages.1'),
};
