// @flow
import * as React from 'react';
import {FlatList, TextInput, TouchableOpacity, View} from 'react-native';
import style from './style';
import PageContainer from '../PageContainer';
import {AppHeader} from '../AppHeader';
import {AppStyles} from '../../App.style';
import {useTranslation} from 'react-i18next';
import Icon from '../Icons';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useSelector} from 'react-redux';
import {URPayContacts_Item} from './item';
import _ from 'lodash';
import {Util} from '../../util';
import Button from '../Button';

type Props = {
    txnType: string,
    close: ()=>void,
    selectedContactsList: { name: string, mobile: string }[],
    setContactsList: { name: string, mobile: string }[],
};
export const Pages_URPayContacts = (props: Props) => {
    const {t} = useTranslation();
    const reduxState: ReducerTypes = useSelector(state => state);
    const [filteredContacts, setFilteredContacts] = React.useState(null);
    const [selectedContacts, setSelectedContacts] = React.useState<string>([]);


    const onFinish = () => {
        props.setContactsList(selectedContacts);
    };

    const onSearch = (value) => {
        if (!value) {
            setFilteredContacts(null);
        }

        const result = _.filter(reduxState.ContactsList, (contact) => {
            return (
                contact.fullName.toLowerCase().indexOf(value.trim().toLowerCase()) > -1 ||
                contact.mobile.indexOf(value.trim().toLowerCase()) > -1
            );
        });

        console.log('////', result);
        setFilteredContacts(result);
    };

    const onUserSelect = (userId: string) => {
        const selectedUserIndex = selectedContacts.indexOf(userId);
        const copiedList = [...selectedContacts];
        if (selectedUserIndex > -1) {
            copiedList.splice(selectedUserIndex, 1);
            setSelectedContacts(copiedList);
        } else {
            setSelectedContacts([...selectedContacts, userId]);
        }

    };

    const renderItem = ({item}) => {
        const isSelectedMobile = selectedContacts.indexOf(item.mobile) > -1;
        return (
            <URPayContacts_Item id={item.mobile} name={item.fullName} isSelected={isSelectedMobile}
                                secondRow={item.mobile} img={item.img}
                                rightIcons={[{icon: '', action: () => null}]} onClick={onUserSelect}/>
        );
    };

    return (
        <PageContainer withPadding={false}>
            <AppHeader
                headerText={'Contacts List'}
                statusBarColor={AppStyles.primary_color_2}
                leftIcon={{icon: 'Cancel', action: props.close}}
                // rightIcon={[{icon: 'Filter', action: this.showFilterToggle}]}
            />
            <View style={style.searchContainer}>
                <Icon name={'Search'} width={25} height={25} fill={AppStyles.base_color_5}
                      style={style.searchIcons}/>
                <TextInput onChangeText={onSearch} style={style.searchInput}
                           placeholder={'Please enter'} placeholderTextColor={AppStyles.base_color_4}/>
            </View>
            <PageContainer withScroll={true} withPadding={true} style={{paddingTop: 30, paddingBottom: 100}}>
                <FlatList
                    data={filteredContacts || reduxState.ContactsList}
                    renderItem={renderItem}
                    extraData={filteredContacts}
                    keyExtractor={item => item.id}
                />
            </PageContainer>
            <Button label={`Next (${selectedContacts.length} is selected)`} action={onFinish} style={{width: '100%', height: 70, borderRadius: 0}}/>
        </PageContainer>
    );
};
