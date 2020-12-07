// @flow
import * as React from 'react';
import {View, TextInput, FlatList, TouchableOpacity, SafeAreaView} from 'react-native';
import {withTranslation} from "react-i18next";
import _ from 'lodash';
import style from './style';
import {AppHeader} from "../AppHeader";
import {AppStyles} from "../../App.style";
import Icon from "../Icons";
import Text from "../Text";
import {SendMoney_Item} from "./item";
import {connect} from "react-redux";
import type {ReducerTypes} from "../../redux/redux.reducers";

type Props = {
    onClose: ()=>void,
    onContactSelect: (contactId: string, mobile: string)=>void,
};
type State = {
    showFilter: boolean,
    filteredContacts: Array<{}>,
};

class Pages_SendMoneyContacts extends React.Component<Props, State> {
    constructor(props) {
        super(props);
        this.state = {
            showFilter: false,
            filteredContacts: null
        }
    }

    close = () => {
        this.props.onClose();
    }

    showFilterToggle = () => {
        this.setState({showFilter: !this.state.showFilter});
    }

    onSearch = (value) => {
        if (!value) {
            this.setState({filteredContacts: null});
        }
        const result = _.filter(this.props.ContactsList, (contact) => {
            const filterReg = new RegExp(`${value.toLowerCase()}`);
            return (filterReg.test(contact.fullName.toLowerCase()) || filterReg.test(contact.mobile));
        })
        this.setState({filteredContacts: result});
    }

    onContactClick = (item) => {
        this.props.onContactSelect(item.id, item.mobile);
    }

    renderItem = ({item}) => {
        return (
            <TouchableOpacity onPress={this.onContactClick.bind(this, item)}>
                <SendMoney_Item name={item.fullName} type={item.mobile} img={item.img}
                                rightIcons={[{icon: '', action: () => null}]}/>
            </TouchableOpacity>
        )
    }

    render() {
        const {t} = this.props;
        return (
            <View style={style.mainContainer}>
                <AppHeader headerText={t('sendMoney.sendMoney')} statusBarColor={AppStyles.primary_color_2}
                           leftIcon={{icon: 'Back', action: this.close}}
                           rightIcon={[{icon: 'Back', action: this.showFilterToggle}]}/>
                <View style={style.searchContainer}>
                    <Icon name={'Search'} width={25} height={25} fill={AppStyles.base_color_5}
                          style={style.searchIcons}/>
                    <TextInput onChangeText={this.onSearch} style={style.searchInput}
                               placeholder={'Please enter'}/>
                    <Icon name={'MyQR2'} width={25} height={25} fill={AppStyles.base_color_5}
                          style={style.searchIcons}/>
                </View>
                <View style={style.addBeneficiaryContainer}>
                    <Icon name={'AddCircle'} width={40} height={40} fill={AppStyles.primary_color_2}/>
                    <Text size={6} weight={'bold'} style={style.addBeneficiaryContainerText}>
                        {t('sendMoney.addNewBen')}
                    </Text>
                </View>
                <View style={style.contactsList}>
                    <Text size={5} weight={'regular'} style={{color: AppStyles.base_color_5, marginBottom: 20}}>
                        {t("sendMoney.yourContacts")}
                    </Text>
                    <SafeAreaView style={{flex: 1}}>
                        <FlatList
                            data={this.state.filteredContacts || this.props.ContactsList}
                            renderItem={this.renderItem}
                            keyExtractor={item => item.id}
                        />
                    </SafeAreaView>
                </View>
            </View>
        );
    };
};

const mapStateToProps = ({ContactsList}: ReducerTypes) => {
    return ({ContactsList})
}
export default connect(mapStateToProps)(withTranslation()(Pages_SendMoneyContacts))