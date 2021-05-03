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
import PageContainer from '../PageContainer';

type Props = {
    type: 'sendMoney' | 'requestMoney',
    onClose: ()=>void,
    onContactSelect: (contactId: string, mobile: string)=>void,
    navigation?: any,
    i18n?: any,
};
type State = {
    showFilter: boolean,
    beneficiariesList: null | {}[],
    //this will be used to merge contacts with beneficiaries.
    contacts_beneficiaries_list: {}[],
    filteredContacts: Array<{}>,
    //this will be set in case we search on a contact and we did not found then we search on it on URPay and found it
    URPayUserDetails: null | { name: string, img: string, mobile: string },
    //used to show a loader while checkin URPay system
    loadingURPayDetails: boolean,
};

class Pages_ContactsList extends React.Component<Props, State> {
    ifFocusedEvent;

    constructor(props) {
        super(props);
        this.state = {
            showFilter: false,
            beneficiariesList: null,
            contacts_beneficiaries_list: [],
            filteredContacts: null,
            mobileNum: null,
            URPayUserDetails: null,
            loadingURPayDetails: false,
        };

        this.focusEvent = this.props.navigation.addListener('focus', () => {
            if (this.props.type !== 'requestMoney') {
                this.getBeneficiariesList();
            } else {
                this.setState({beneficiariesList: []});
            }
        });
    }

    async componentDidMount() {
        //hide tabs
        this.props.SetIsTabsShowing(false);

        const mergeContactsWithBenef = () => {
            //if we have permission then we are going to check if we finished reading the contacts list or not
            if (this.props.ContactsList && this.props.ContactsList.length) {
                //if it finished then we are going to initialize the contacts_beneficiaries_list with contacts list
                // if not finished yet then it will be handled in component did update
                this.setState({
                    contacts_beneficiaries_list: [
                        ...this.state.contacts_beneficiaries_list,
                        ...this.props.ContactsList,
                    ],
                });
            }
        };

        const isAuthorized = await Util.Functions.CheckContactsPermission(false);
        if (isAuthorized === false) {
            setTimeout(async () => {
                const isAuthorized = await Util.Functions.CheckContactsPermission(true);
                if (isAuthorized === true) {
                    await Util.SharedProcess.GetContactsList();
                }
            }, 1000);
        } else {
            mergeContactsWithBenef();
        }
    }

    componentDidUpdate(prevProps: Props, prevState: State, prevContext: *): * {
        //check if the contacts list was not filled yet before and we received now to merge it with beneficiaries
        if (prevProps.ContactsList === null && this.props.ContactsList !== null) {
            this.setState({
                contacts_beneficiaries_list: [
                    ...this.state.contacts_beneficiaries_list,
                    ...this.props.ContactsList,
                ],
            });
        }

        //this will be called after we got the list of beneficiaries to merge it with contacts list
        if (
            (
                prevState.beneficiariesList === null && this.state.beneficiariesList !== null &&
                this.state.beneficiariesList.length
            ) ||
            (prevState.beneficiariesList?.length !== this.state.beneficiariesList?.length)
        ) {
            this.setState({
                contacts_beneficiaries_list: [
                    ...this.props.ContactsList || [],
                    ...this.state.beneficiariesList,
                ],
            });
        }
        if (prevState.contacts_beneficiaries_list?.length !== this.state.contacts_beneficiaries_list?.length) {
            //remove duplicate records
            let finalList = _.uniqBy(this.state.contacts_beneficiaries_list, (x) => {
                if ([API.CONSTANTS.BENEFICIARIES_TYPE.INTERNATIONAL, API.CONSTANTS.BENEFICIARIES_TYPE.LOCAL].indexOf(x.type) > -1) {
                    return x.id;
                } else {
                    return x.mobile;
                }
            });
            //sort the list and update the state every time we have a new item in the list
            finalList = _.sortBy(finalList, (x) => {
                if (x.iban) {
                    return x.nickName;
                } else {
                    return x.fullName;
                }
            });

            this.setState({contacts_beneficiaries_list: finalList});
        }
    }

    componentWillUnmount(): * {
        //show tabs again
        this.props.SetIsTabsShowing(true);
        this.focusEvent();
    }


    /**
     * Get beneficiaries list and update list state
     * @returns {Promise<unknown>}
     */
    getBeneficiariesList = async () => {
        return new Promise(async (resolve, reject) => {
            try {
                const [response1, response2] = await Promise.all([
                    API.API_Calls.Beneficiaries.getBeneficiaries({
                        limit: 20,
                        offset: 0,
                        type: API.CONSTANTS.BENEFICIARIES_TYPE.LOCAL,
                    }),
                    API.API_Calls.Beneficiaries.getBeneficiaries({
                        limit: 20,
                        offset: 0,
                        type: API.CONSTANTS.BENEFICIARIES_TYPE.INTERNATIONAL,
                    }),
                ]);
                if (response1.withError === true || response2.withError === true) {
                    // this.props.SetToast(API.getErrorMessage(response.errorCode), 'danger');
                    this.setState({beneficiariesList: []});
                    return;
                }
                Util.Functions.LayoutAnimation('easeInEaseOut');
                this.setState({
                    beneficiariesList: [
                        ...response1.body.beneficiariesList,
                        ...response2.body.beneficiariesList,
                    ],
                });
                resolve();
            } catch (e) {
                console.log(e);
                resolve();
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

        const result = _.filter(this.state.contacts_beneficiaries_list, (contact) => {
            return (
                contact.fullName?.toLowerCase().indexOf(value.trim().toLowerCase()) > -1 ||
                contact.mobile?.indexOf(value.trim().toLowerCase()) > -1 ||
                contact.iban?.indexOf(value.trim().toLowerCase()) > -1
            );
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

    /**
     * When the user click on any of the contacts / Beneficiary
     * if the user click on contact then item will contain id & mobile
     * if the user click on beneficiary then item will contain all beneficiary details
     * @param item
     */
    onContactClick = (item) => {
        if ([API.CONSTANTS.BENEFICIARIES_TYPE.INTERNATIONAL, API.CONSTANTS.BENEFICIARIES_TYPE.LOCAL].indexOf(item.type) > -1) {
            this.props.onContactSelect(item);
        } else {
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
            this.props.onContactSelect({id: item.id, mobile: mobile});
        }
    };

    renderItem = ({item, index}) => {
        const {t} = this.props;
        if (item.type === API.CONSTANTS.BENEFICIARIES_TYPE.LOCAL) {
            return (
                <TouchableOpacity onPress={this.onContactClick.bind(this, item)}>
                    <SendMoney_Item id={item.id} index={index} name={item.fullName} countryCode={item.countryCode}
                                    secondRow={item.bankName} type={'beneficiaries'}
                                    isUrPay={false} refreshBeneficiaries={this.getBeneficiariesList}/>
                </TouchableOpacity>
            );
        } else if (item.type === API.CONSTANTS.BENEFICIARIES_TYPE.INTERNATIONAL) {
            return (
                <TouchableOpacity onPress={this.onContactClick.bind(this, item)}>
                    <SendMoney_Item id={item.id} index={index} name={item.fullName} countryCode={item.countryCode}
                                    secondRow={Util.Constants.MONEY_GRAM_DELIVRY_OPTIONS[item.deliveryOption]} type={'internationalBenef'}
                                    isUrPay={false} refreshBeneficiaries={this.getBeneficiariesList}/>
                </TouchableOpacity>
            );
        } else {
            return (
                <TouchableOpacity onPress={this.onContactClick.bind(this, item)}>
                    <SendMoney_Item id={item.mobile} index={index} name={item.fullName} secondRow={item.mobile} type={'mobile'}
                                    img={item.img}
                                    isUrPay={item.isURPay}/>
                </TouchableOpacity>
            );
        }
    };

    addNewBeneficiary = () => {
        this.props.navigation.push('addBeneficiary');
    };

    render() {
        const {t, type} = this.props;
        return (
            <PageContainer withPadding={false} bgColor={AppStyles.body_bg_color_4}>
                <AppHeader
                    headerText={type === 'sendMoney' ? t('sendMoney.sendMoney') : t('sendMoney.requestMoney')}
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
                            data={this.state.filteredContacts || this.state.contacts_beneficiaries_list}
                            renderItem={this.renderItem}
                            showsVerticalScrollIndicator={false}
                            keyExtractor={item => item.id}
                        />
                    </SafeAreaView>
                </View>
                <ContactsList_SyncingContacts
                    isShowing={this.props.ContactsList === null || this.state.beneficiariesList === null}/>


            </PageContainer>
        );
    }


}


const mapActionToProps = (dispatch) => {
    return bindActionCreators({SetToast, SetIsTabsShowing}, dispatch);
};
const mapStateToProps = ({ContactsList}: ReducerTypes) => {
    return ({ContactsList});
};
export default connect(mapStateToProps, mapActionToProps)(withTranslation()(Pages_ContactsList));
