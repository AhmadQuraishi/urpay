// @flow

import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  SectionList,
} from 'react-native';
import { withTranslation } from 'react-i18next';
import _ from 'lodash';
import style from './style';
import API from '../../api';
import { AppHeader } from '../AppHeader';
import Icon from '../Icons';
import Text from '../Text';
import { SendMoney_Item } from './item';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import { Util } from 'urpay/utils';
import { ActivityIndicator } from '../ActivityIndicator';
import { ContactsList_SyncingContacts } from './syncing';
import PageContainer from '../PageContainer';
import { SendMoneyToURPayNewNumber } from '../../container/sendMoney/sendMoneyToURPayNewNumber';
import {SafeAreaView} from 'react-native-safe-area-context';
import type { ReducerTypes } from 'urpay/redux/types';
import { SetToast } from 'urpay/redux/redux.actions';
import { SetIsTabsShowing } from 'urpay/redux/redux.actions';
import { ThemeContext } from 'src/Theme/themeProvider';

type Props = {
  type: 'sendMoney' | 'requestMoney',
  contactType?: string,
  //
  // subTypes:
  // | 'urPayContacts'
  // | 'internationalContacts'
  // | 'localContacts'

  onClose: () => void,
  onContactSelect: (contactId: string, mobile: string) => void,
  navigation?: any,
  i18n?: any,
  withFreq?: boolean,
};
type State = {
  showFilter: boolean,
  beneficiariesList: null | {}[],
  //this will be used to merge contacts with beneficiaries.
  contacts_beneficiaries_list: {}[],
  contacts_beneficiaries_list_final: {}[],
  filteredContacts: Array<{}>,
  //this will be set in case we search on a contact and we did not found then we search on it on URPay and found it
  URPayUserDetails: null | { name: string, img: string, mobile: string },
  //used to show a loader while checkin URPay system
  loadingURPayDetails: boolean,
  isOpen: boolean,
};

class Pages_ContactsList extends React.Component<Props, State> {
  ifFocusedEvent;
  navigation = this.props.navigation;
  static contextType = ThemeContext;

  constructor(props) {
    super(props);
    this.state = {
      showFilter: false,
      beneficiariesList: null,
      contacts_beneficiaries_list: [],
      contacts_beneficiaries_list_final: [],
      filteredContacts: null,
      orderByTest: null,
      mobileNum: null,
      URPayUserDetails: null,
      loadingURPayDetails: false,
      contactType: this.props?.route?.params?.contactType,
      isOpen: false,
    };

    this.focusEvent = this.props?.navigation?.addListener?.('focus', () => {
      if (this.props.type !== 'requestMoney') {
        this.getBeneficiariesList();
      } else {
        this.setState({ beneficiariesList: [] });
      }
    });
  }

  toggleOpen = () => {
    Util.Functions.LayoutAnimation('easeInEaseOut');
    this.setState({ isOpen: !this.state.isOpen });
  };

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
      // this.urPayContactsLooper();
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

    const unsubscribe = this.navigation.dangerouslyGetParent();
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
      (prevState.beneficiariesList === null &&
        this.state.beneficiariesList !== null &&
        this.state.beneficiariesList.length) ||
      prevState.beneficiariesList?.length !==
        this.state.beneficiariesList?.length
    ) {
      this.setState({
        contacts_beneficiaries_list: [
          ...(this.props.ContactsList || []),
          ...this.state.beneficiariesList,
        ],
      });
    }
    if (
      prevState.contacts_beneficiaries_list?.length !==
      this.state.contacts_beneficiaries_list?.length
    ) {
      //remove duplicate records
      let finalList = _.uniqBy(this.state.contacts_beneficiaries_list, (x) => {
        if (
          [
            API.CONSTANTS.BENEFICIARIES_TYPE.INTERNATIONAL,
            API.CONSTANTS.BENEFICIARIES_TYPE.LOCAL,
          ].indexOf(x.type) > -1
        ) {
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
      this.urPayContactsLooper(finalList);
      this.setState({ contacts_beneficiaries_list: finalList });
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
          this.setState({ beneficiariesList: [] });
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
        console.error(e);
        resolve();
      }
    });
  };

  close = () => {
    this.props.onclose ? this.props.onClose() : this.props.navigation.goBack();
  };

  showFilterToggle = () => {
    this.setState({ showFilter: !this.state.showFilter });
  };

  onSearch = (value) => {
    if (!value) {
      this.setState({ filteredContacts: null });
    }

    const result = _.filter(
      this.state.contacts_beneficiaries_list,
      (contact) => {
        return (
          contact.fullName?.toLowerCase().indexOf(value.trim().toLowerCase()) >
            -1 ||
          contact.mobile?.indexOf(value.trim().toLowerCase()) > -1 ||
          contact.iban?.indexOf(value.trim().toLowerCase()) > -1
        );
      }
    );

    //check if the we search on a mobile app and it's not in our contact list and it matched 10 digits
    //then we have to call URPay to check if the mobile has a wallet
    const checkMobileReg = new RegExp('^05[0-9]{8}$');
    if (checkMobileReg.test(value) === true && result.length === 0) {
      //add country code to mobile number
      const mobileWidthCode = `${Util.Constants.COUNTRY_CODE}${value.substring(
        1
      )}`;
      this.searchOnURPay(mobileWidthCode);
      this.setState({ filteredContacts: result });
    } else {
      //We have to clear URPayUserDetails in not matching
      this.setState({ filteredContacts: result, URPayUserDetails: null });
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
      this.setState({ loadingURPayDetails: true });
      const response =
        await API.API_Calls.ConsumerMng.getConsumerProfileDisplayDetails({
          mobile: mobile,
        });
      if (response.withError === true) {
        const consumerDetails = {
          mobile: mobile,
        };
        this.setState({
          URPayUserDetails: consumerDetails,
          loadingURPayDetails: false,
        });
      } else {
        const consumerDetails = {
          name:
            this.props.i18n.language === Util.Constants.LANGUAGES.EN
              ? response.body.name.en
              : response.body.name.ar,
          img: null,
          mobile: mobile,
        };
        this.setState({
          URPayUserDetails: consumerDetails,
          loadingURPayDetails: false,
        });
      }
    } catch (e) {
      // this.props.SetToast(API.getErrorMessage(e.errorCode, e), 'danger');
      // this.setState({loadingURPayDetails: false});
      const consumerDetails = {
        name: '',
        img: null,
        mobile: mobile,
      };
      this.setState({
        URPayUserDetails: consumerDetails,
        loadingURPayDetails: false,
      });
    }
  };

  onScanQrPressed = () => {};

  /**
   * When the user click on any of the contacts / Beneficiary
   * if the user click on contact then item will contain id & mobile
   * if the user click on beneficiary then item will contain all beneficiary details
   * @param item
   */
  onContactClick = (item) => {
    if (
      [
        API.CONSTANTS.BENEFICIARIES_TYPE.INTERNATIONAL,
        API.CONSTANTS.BENEFICIARIES_TYPE.LOCAL,
      ].indexOf(item.type) > -1
    ) {
      this.props.onContactSelect(item);
    } else {
      if (!item) {
        return;
      }
      let mobile;
      if (item?.mobile[0] === '+') {
        mobile = item.mobile;
      } else if (item?.mobile.substring(0, 2) === '00') {
        mobile = `+${item?.mobile.substring(2)}`;
      } else {
        mobile = `${Util.Constants.COUNTRY_CODE}${item?.mobile.substring(1)}`;
      }
      this.props.onContactSelect({ id: item.id, mobile: mobile });
    }
  };

  renderItem = ({ item, index }) => {
    const { t } = this.props;
    if (item.type === API.CONSTANTS.BENEFICIARIES_TYPE.LOCAL) {
      return (
        <TouchableOpacity
          {...getTestId(
            'TouchableOpacity.feb0b18c-6a45-4737-a7cd-a71be1496a9d'
          )}
          onPress={this.onContactClick.bind(this, item)}
        >
          <SendMoney_Item
            {...getTestId(
              'SendMoney_Item.67b97428-6f2f-4206-a9d3-585d20123bf6'
            )}
            id={item.id}
            index={index}
            name={item.fullName}
            countryCode={item.countryCode}
            secondRow={item.bankName}
            type={'beneficiaries'}
            isUrPay={false}
            refreshBeneficiaries={this.getBeneficiariesList}
          />
        </TouchableOpacity>
      );
    } else if (item.type === API.CONSTANTS.BENEFICIARIES_TYPE.INTERNATIONAL) {
      return (
        <SendMoney_Item
          {...getTestId('SendMoney_Item.e8be367e-69e1-4220-a7ab-f61960730b3f')}
          onPress={this.onContactClick.bind(this, item)}
          id={item.id}
          index={index}
          name={item.fullName}
          countryCode={item.countryCode}
          secondRow={item.bankName}
          type={'internationalBenef'}
          isUrPay={false}
          refreshBeneficiaries={this.getBeneficiariesList}
        />
      );
    } else if (
      this.state.contactType !== null &&
      this.state.contactType === 'urPayContacts'
    ) {
      return (
        <TouchableOpacity
          {...getTestId(
            'TouchableOpacity.c5d5e9aa-8ff7-440b-ae34-4f26def997ab'
          )}
          onPress={this.onContactClick.bind(this, item)}
        >
          <SendMoney_Item
            {...getTestId(
              'SendMoney_Item.408c334a-c7f1-4d62-957a-c8b101da5d0f'
            )}
            id={item.mobile}
            index={index}
            name={item.fullName}
            secondRow={item.mobile}
            type={'mobile'}
            img={item.img}
            isUrPay={item.isURPay}
          />
        </TouchableOpacity>
      );
    }
  };

  addNewBeneficiary = () => {
    // this.toggleOpen();
    this.props.navigation.push('addBeneficiary');
  };

  urPayContactsLooper = (contactsList) => {
    let contactsGroup;
    const { t } = this.props;
    if (this.state.contactType === 'internationalContacts') {
      contactsGroup = _.filter(contactsList, (x) => {
        return x.type === API.CONSTANTS.BENEFICIARIES_TYPE.INTERNATIONAL;
      });
      contactsGroup = [{ title: 'International', data: contactsGroup }];
    } else if (this.state.contactType === 'localContacts') {
      contactsGroup = _.filter(contactsList, (x) => {
        return x.type === API.CONSTANTS.BENEFICIARIES_TYPE.LOCAL;
      });
      contactsGroup = [{ title: 'Local', data: contactsGroup }];
    } else {
      contactsGroup = _.groupBy(contactsList, (x) => x.isURPay);

      contactsGroup = [
        { title: t('dashboard.URPayContact'), data: contactsGroup.true },
        { title: t('dashboard.phoneContacts'), data: contactsGroup.false },
      ];
    }

    this.setState({
      contacts_beneficiaries_list_final: contactsGroup,
    });
  };

  createBeneficiary = () => {
    const { AppStylesV2 } = this.context;

    // {/*todo remove below code later*/}
    // {/*============== Add new beneficiary - will be removed later ===============*/}
    return (
      <TouchableOpacity
        {...getTestId('TouchableOpacity.189309c5-9456-4121-adea-e13fa150eb86')}
        style={style.addBeneficiaryContainer}
        onPress={this.addNewBeneficiary}
      >
        <Icon
          {...getTestId('Icon.505f1b51-b40a-47e2-b9ac-3e73b5cfcb26')}
          name={'AddCircle'}
          width={40}
          height={40}
          fill={AppStylesV2.content_action}
        />
        <Text
          {...getTestId('Text.fe4fe77b-5f3b-4fd0-b994-f86f3bb4a0b2')}
          size={6}
          weight={'bold'}
          style={style.addBeneficiaryContainerText}
        >
          {this.props.t('sendMoney.addNewBen')}
        </Text>
      </TouchableOpacity>
    );
  };

  sectionListHeader = () => {
    if (this.state.contactType && this.state.contactType === 'localContacts') {
      return this.createBeneficiary();
    }
    if (
      this.state.contactType &&
      this.state.contactType === 'internationalContacts'
    ) {
      return this.createBeneficiary();
    } else {
      return (
        <SendMoneyToURPayNewNumber
          {...getTestId(
            'SendMoneyToURPayNewNumber.e28bd44a-8d9b-4063-83f8-25a2f9488267'
          )}
        />
      );
    }
  };

  render() {
    const { AppStylesV2 } = this.context;
    // const style = useStyle(styles) // needs to double check

    const { t, type } = this.props;
    return (
      <PageContainer
        {...getTestId('PageContainer.05712eed-2154-4032-9a81-85b01c005553')}
        withPadding={false}
        bgColor={AppStylesV2.background_light}
      >
        <AppHeader
          statusBarStyle={AppStylesV2.background_action}
          icon={'International_gradient'}
          headerText={
            ['internationalContacts', 'localContacts'].indexOf(
              this.state.contactType
            ) > -1
              ? 'Beneficiaries'
              : 'Contact List'
          }
          leftIcon={{ icon: 'Back', action: this.close }}
          //rightIcon={[{icon: 'Filter', action: this.showFilterToggle}]}
        />
        <View
          {...getTestId('View.10dbb206-91a8-4ba8-b473-ceebbed6f124')}
          style={style.searchContainer}
        >
          <Icon
            {...getTestId('Icon.b8b8e666-5af9-496e-b2ed-a5b00494883b')}
            name={'Search'}
            width={25}
            height={25}
            fill={AppStylesV2.content_disabled}
            style={style.searchIcons}
          />
          <TextInput
            {...getTestId('TextInput.b4c01dc9-e3bd-4615-b43a-b8fd90af400b')}
            onChangeText={this.onSearch}
            style={style.searchInput}
            placeholder={t('splitBill.messages.3')}
            placeholderTextColor={AppStylesV2.content_paragraph}
          />
        </View>

        <View
          {...getTestId('View.875f7fcb-3526-4189-a5c0-71838e4607c6')}
          style={style.contactsList}
        >
          {this.state.filteredContacts?.length === 0 &&
            this.state.URPayUserDetails !== null && (
              <TouchableOpacity
                {...getTestId(
                  'TouchableOpacity.5be781a4-644b-4d40-ad1f-ebef55f71514'
                )}
                onPress={this.onContactClick.bind(this, {
                  id: this.state.URPayUserDetails.mobile,
                  name: this.state.URPayUserDetails.name,
                  mobile: this.state.URPayUserDetails.mobile,
                })}
              >
                <SendMoney_Item
                  {...getTestId(
                    'SendMoney_Item.4d6d103e-f5f2-4eec-9455-f916241d783f'
                  )}
                  name={
                    this.state.URPayUserDetails?.name ||
                    this.state.URPayUserDetails?.mobile
                  }
                  type={
                    this.state.URPayUserDetails.name
                      ? this.state.URPayUserDetails.mobile
                      : null
                  }
                  img={this.state.URPayUserDetails.img}
                  rightIcons={[{ icon: '', action: () => null }]}
                />
              </TouchableOpacity>
            )}
          {
            /*show "not found" in case of
                                                 search result is zero
                                                * and userDetails is null
                                                  and there is no loading.
                                                  -- Note: we are searching locally first then we did a call for the BE to check
                                                  if the user is available as URPay */
            this.state.filteredContacts?.length === 0 &&
              this.state.URPayUserDetails === null &&
              this.state.loadingURPayDetails === false && (
                <Text
                  {...getTestId('Text.4f38e3c2-b379-4b50-833d-c70ec2028059')}
                  size={8}
                  style={style.notFoundText}
                >
                  {t('sendMoney.notFound')}
                </Text>
              )
          }
          {
            //show loader, we are checking URPay DB
            this.state.filteredContacts?.length === 0 &&
              this.state.URPayUserDetails === null &&
              this.state.loadingURPayDetails === true && (
                <ActivityIndicator
                  {...getTestId(
                    'ActivityIndicator.dfdcee64-22a3-4b9f-bdd8-ab870ed0d3ba'
                  )}
                />
              )
          }
          <SafeAreaView
            {...getTestId('SafeAreaView.29f02891-77c7-4d64-8265-887c2c5df224')}
            style={{ flex: 1, padding: 0 }}
          >
            <SectionList
              {...getTestId('SectionList.ec944298-f84f-4ba1-98f8-532b6028a076')}
              stickySectionHeadersEnabled={false}
              showsHorizontalScrollIndicator={false}
              showsVerticalScrollIndicator={false}
              sections={this.state.contacts_beneficiaries_list_final}
              keyExtractor={(item, index) => item.mobile}
              ListHeaderComponent={this.sectionListHeader}
              renderItem={this.renderItem}
              renderSectionHeader={({ section }) => {
                return (
                  <Text
                    {...getTestId('Text.2e1fa9d8-b4d5-4921-923d-db9eb6445f49')}
                    size={5}
                    weight={'regular'}
                    style={{
                      color: AppStylesV2.content_paragraph,
                      marginBottom: 20,
                    }}
                  >
                    {section.title}
                  </Text>
                );
              }}
            />
          </SafeAreaView>
        </View>
        <ContactsList_SyncingContacts
          {...getTestId(
            'ContactsList_SyncingContacts.03f95191-ce00-4b32-b56c-4c12d962285e'
          )}
          isShowing={
            this.props.ContactsList === null ||
            this.state.beneficiariesList === null
          }
        />
      </PageContainer>
    );
  }
}

const mapActionToProps = (dispatch) => {
  return bindActionCreators({ SetToast, SetIsTabsShowing }, dispatch);
};
const mapStateToProps = ({ ContactsList, UserDetails }: ReducerTypes) => {
  return { ContactsList, UserDetails };
};

export default connect(
  mapStateToProps,
  mapActionToProps
)(withTranslation()(Pages_ContactsList));
