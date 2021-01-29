// @flow
import * as React from 'react';
import {View, TextInput, FlatList, TouchableOpacity, SafeAreaView} from 'react-native';
import {withTranslation} from 'react-i18next';
import _ from 'lodash';
import style from './style';
import API from '../../api';
import {AppHeader} from '../AppHeader';
import {AppStyles} from '../../App.style';
import Icon from '../Icons';
import Text from '../Text';
import {SendMoney_Item} from './item';
import {connect} from 'react-redux';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {SetToast} from '../../redux/redux.actions/setToast';
import {bindActionCreators} from 'redux';
import {Util} from '../../util';
import {Loader} from '../Loader';
import {ActionSheet} from '../ActionSheet';
import Animated from 'react-native-reanimated';
import {ActivityIndicator} from '../ActivityIndicator';
import {ContactsList_SyncingContacts} from './syncing';
import {SetIsTabsShowing} from '../../redux/redux.actions/setIsMenuShow';

type Props = {
    type: 'sendMoney' | 'requestMoney',
    onClose: ()=>void,
    onContactSelect: (contactId: string, mobile: string)=>void,
    navigation?: any,
    i18n?: any,
};
type State = {
    showFilter: boolean,
    contacts_beneficiaries_list: {}[],
    filteredContacts: Array<{}>,
    //this will be set in case we search on a contact and we did not found then we search on it on URPay and found it
    URPayUserDetails: null | { name: string, img: string, mobile: string },
    //used to show a loader while checkin URPay system
    loadingURPayDetails: boolean,
};

class Pages_ContactsList extends React.Component<Props, State> {

    constructor(props) {
        super(props);
        this.state = {
            showFilter: false,
            filteredContacts: null,
            mobileNum: null,
            URPayUserDetails: null,
            loadingURPayDetails: false,
        };
    }

    async componentDidMount() {
        //hide tabs
        this.props.SetIsTabsShowing(false);

        //check if we have permission to read contacts
        const havePermission = await Util.Functions.CheckContactsPermission(false);
        if (havePermission === false) {

        } else {

        }

        //if not then call get beneficiary list and set search list

        //if yes then check if the contacts are ready and synced with BE

        //if yes call benef. and merge the response with contacts and set search

        //if not wait until it synced and then call benefi and merge them

        this.setState({filteredContacts: this.props.ContactsList});
        //check contacts list permission without asking user
        const isAuthorized = await Util.Functions.CheckContactsPermission(false);
        //if not perm. then ask the user and get the contacts list if accept
        if (isAuthorized === false) {
            const isAuthorized = await Util.Functions.CheckContactsPermission(true);
            if (isAuthorized === true) {
                await Util.SharedProcess.GetContactsList();
            }
        }

        try {
            const beneficiariesList = await API.API_Calls.Beneficiaries.getBeneficiaries({
                limit: 100,
                offset: 0,
                type: API.CONSTANTS.BENEFICIARIES_TYPE.LOCAL,
            });
        } catch (e) {
            console.log(e);
        }


    }

    componentDidUpdate(prevProps: Props, prevState: State, prevContext: *): * {
        if (prevState.contacts_beneficiaries_list?.length !== this.state.contacts_beneficiaries_list?.length) {
            _.sort(this.state.contacts_beneficiaries_list);
        }
    }

    componentWillUnmount(): * {
        //show tabs again
        this.props.SetIsTabsShowing(true);
    }


    getBeneficiariesList = async () => {
        return new Promise(async (resolve, reject) => {
            try {
                const response = await API.API_Calls.Beneficiaries.getBeneficiaries({
                    limit: 100,
                    offset: 0,
                    type: API.CONSTANTS.BENEFICIARIES_TYPE.LOCAL,
                });
                if (response.withError === true) {
                    this.props.SetToast(API.getErrorMessage(response.errorCode), 'danger');
                    return;
                }

                this.setState({
                    contacts_beneficiaries_list: [
                        ...this.state.contacts_beneficiaries_list,
                        ...response.body.beneficiariesList,
                    ],
                });
            } catch (e) {
                console.log(e);
            }
        });

    };

    close = () => {
        this.props.onClose();
    };

    showFilterToggle = () => {
        this.setState({showFilter: !this.state.showFilter});
    };

    onSearch = (value) => {
        if (!value) {
            this.setState({filteredContacts: null});
        }


        const result = _.filter(this.props.ContactsList, (contact) => {
            const filterReg = new RegExp(`${value.replace(/[^a-zA-Z0-9 ]/g, '').toLowerCase()}`);
            return (filterReg.test(contact.fullName.toLowerCase()) || filterReg.test(contact.mobile));
        });

        //check if the we search on a mobile app and it's not in our contact list and it matched 10 digits
        //then we have to call URPay to check if the mobile has a wallet
        const checkMobileReg = new RegExp('^05[0-9]{8}$');
        if (checkMobileReg.test(value) === true && result.length === 0) {
            //add country code to mobile number
            const mobileWidthCode = `${Util.Constants.COUNTRY_CODE}${value.substring(1)}`;
            this.searchOnURPay(mobileWidthCode);
            this.setState({filteredContacts: result});
        } else {
            //We have to clear URPayUserDetails in not matching
            this.setState({filteredContacts: result, URPayUserDetails: null});
        }
    };

    /**
     * search on URPay using mobile number
     * this will be called after the user enter the full number 10 digits
     * @param mobile
     * @returns {Promise<void>}
     */
    searchOnURPay = async (mobile: string) => {
        try {
            this.setState({loadingURPayDetails: true});
            const response = await API.API_Calls.ConsumerMng.getConsumerProfileDisplayDetails({mobile: mobile});
            if (response.withError === true) {
                const consumerDetails = {
                    mobile: mobile,
                };
                this.setState({URPayUserDetails: consumerDetails, loadingURPayDetails: false});
            } else {
                const consumerDetails = {
                    name: this.props.i18n.language === Util.Constants.LANGUAGES.EN ? response.body.name.en : response.body.name.ar,
                    img: null,
                    mobile: mobile,
                };
                this.setState({URPayUserDetails: consumerDetails, loadingURPayDetails: false});
            }
        } catch (e) {
            // this.props.SetToast(API.getErrorMessage(e.errorCode, e), 'danger');
            // this.setState({loadingURPayDetails: false});
            const consumerDetails = {
                name: '',
                img: null,
                mobile: mobile,
            };
            this.setState({URPayUserDetails: consumerDetails, loadingURPayDetails: false});

        }
    };

    onScanQrPressed = () => {
        console.log('dddd');
    };

    onContactClick = (item) => {
        if (!item) {
            return;
        }
        let mobile;
        if (item.mobile[0] === '+') {
            mobile = item.mobile;
        } else if (item.mobile.substring(0, 2) === '00') {
            mobile = `+${item.mobile.substring(2)}`;
        } else {
            mobile = `${Util.Constants.COUNTRY_CODE}${item.mobile.substring(1)}`;
        }
        this.props.onContactSelect(item.id, mobile);
    };

    renderItem = ({item}) => {
        return (
            <TouchableOpacity onPress={this.onContactClick.bind(this, item)}>
                <SendMoney_Item name={item.fullName} type={item.mobile} img={item.img} isUrPay={item.isURPay}/>
            </TouchableOpacity>
        );
    };

    addNewBeneficiary = () => {
        this.props.navigation.push('addBeneficiary');
    };

    render() {
        const {t, type} = this.props;
        return (
            <View style={style.mainContainer}>
                <AppHeader headerText={type === 'sendMoney' ? t('sendMoney.sendMoney') : t('sendMoney.requestMoney')}
                           statusBarColor={AppStyles.primary_color_2}
                           leftIcon={{icon: 'Back', action: this.close}}
                    // rightIcon={[{icon: 'Filter', action: this.showFilterToggle}]}
                />
                <View style={style.searchContainer}>
                    <Icon name={'Search'} width={25} height={25} fill={AppStyles.base_color_5}
                          style={style.searchIcons}/>
                    <TextInput onChangeText={this.onSearch} style={style.searchInput}
                               placeholder={'Please enter'} placeholderTextColor={AppStyles.base_color_4}/>
                    <TouchableOpacity onPress={this.onScanQrPressed}>
                        <Icon name={'MyQR2'} width={25} height={25} fill={AppStyles.base_color_5}
                              style={style.searchIcons}/>
                    </TouchableOpacity>
                </View>
                {
                    this.props.type === 'sendMoney' &&
                    <TouchableOpacity style={style.addBeneficiaryContainer} onPress={this.addNewBeneficiary}>
                        <Icon name={'AddCircle'} width={40} height={40} fill={AppStyles.primary_color_2}/>
                        <Text size={6} weight={'bold'} style={style.addBeneficiaryContainerText}>
                            {t('sendMoney.addNewBen')}
                        </Text>
                    </TouchableOpacity>
                }
                <View style={style.contactsList}>
                    <Text size={5} weight={'regular'} style={{color: AppStyles.base_color_5, marginBottom: 20}}>
                        {
                            this.state.URPayUserDetails !== null ?
                                t('sendMoney.foundInURPay') :
                                t('sendMoney.yourContacts')
                        }
                    </Text>
                    {
                        this.state.filteredContacts?.length === 0 && this.state.URPayUserDetails !== null &&
                        <TouchableOpacity
                            onPress={this.onContactClick.bind(this, {
                                id: this.state.URPayUserDetails.mobile,
                                name: this.state.URPayUserDetails.name,
                                mobile: this.state.URPayUserDetails.mobile,
                            })}>
                            <SendMoney_Item
                                name={this.state.URPayUserDetails?.name || this.state.URPayUserDetails?.mobile}
                                type={this.state.URPayUserDetails.name ? this.state.URPayUserDetails.mobile : null}
                                img={this.state.URPayUserDetails.img}
                                rightIcons={[{icon: '', action: () => null}]}/>
                        </TouchableOpacity>
                    }
                    {
                        /*show "not found" in case of
                         search result is zero
                        * and userDetails is null
                          and there is no loading.
                          -- Note: we are searching locally first then we did a call for the BE to check
                          if the user is available as URPay */
                        this.state.filteredContacts?.length === 0 &&
                        this.state.URPayUserDetails === null &&
                        this.state.loadingURPayDetails === false &&
                        <Text size={8} style={style.notFoundText}>{t('sendMoney.notFound')}</Text>
                    }
                    {
                        //show loader, we are checking URPay DB
                        this.state.filteredContacts?.length === 0 &&
                        this.state.URPayUserDetails === null &&
                        this.state.loadingURPayDetails === true &&
                        <ActivityIndicator/>
                    }
                    <SafeAreaView style={{flex: 1}}>
                        <FlatList
                            data={this.state.filteredContacts || this.props.ContactsList}
                            renderItem={this.renderItem}
                            keyExtractor={item => item.id}
                        />
                    </SafeAreaView>
                </View>
                <ContactsList_SyncingContacts isShowing={true}/>
            </View>

        );
    };
};


const mapActionToProps = (dispatch) => {
    return bindActionCreators({SetToast, SetIsTabsShowing}, dispatch);
};
const mapStateToProps = ({ContactsList}: ReducerTypes) => {
    return ({ContactsList});
};
export default connect(mapStateToProps, mapActionToProps)(withTranslation()(Pages_ContactsList));
