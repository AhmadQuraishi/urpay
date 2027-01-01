// @flow

import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {View, Animated, TouchableOpacity} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
import _ from 'lodash';

import styles from './style';
import PageContainer from '../../components/PageContainer';
import {AppHeader} from '../../components/AppHeader';
import {Title} from '../../components/Title';
import {ListView_FlatListItemTransactional} from '../../components/listView.FlatListItemTransactional';
import {ActivityIndicator} from '../../components/ActivityIndicator';
import {Tabs} from '../../components/Tabs';
import Text from '../../components/Text';
import {Field} from 'formik';
import InputField from '../../components/inputFields/TextInputField';
import {Form} from '../../components/Form';
import FormBody from '../../components/FormBody';
import Button from '../../components/ButtonV2';
import {Pages_URPayContacts} from '../../components/Pages.URPayContacts';
import {SliderModal} from '../../components/SliderModal';
import {Button_Icon} from '../../components/Button.Icon';
import {SplitBill_ContactsInput} from './contactsInputs';
import {SplitBill_Confirmation} from './confirmation';
import {PrivateRoutes} from '../../routes/RoutesList';
import Switcher from '../../components/inputFields/Switcher';

import API from 'urpay/api';
import {Util} from 'urpay/utils';
import {SetToast} from 'urpay/redux/redux.actions';
import {
  getOptimizedContacts,
  getUserProfilePic,
  getUserWallets,
} from 'urpay/redux/redux.selectors';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

type Props = {
  route: {
    params: {id: string},
  },
};
export const SplitBill = (props: Props) => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const {t, i18n} = useTranslation();

  const optimizedContacts = useSelector(getOptimizedContacts);
  const userWallets = useSelector(getUserWallets);
  const userProfilePic = useSelector(getUserProfilePic);

  const dispatch = useDispatch();
  const [txnDetails, setTxnDetails] = React.useState<null | {
    txnId: string,
    type: string,
    date: string,
    merchantName: string,
    branchName?: string,
    amount: string,
  }>(null);
  //check items in <Tabs
  // {...getTestId('Tabs.a29e95ea-4f77-4b5d-8803-df2aea874a0f')}
  // > component to know the meaning of value
  const [selectedTab, setSelectedTab] = React.useState<number>(0);
  const [isContactsOpen, setIsContactsOpen] = React.useState(false);
  const [selectedContacts, setSelectedContacts] = React.useState([]);
  const [includeMe, setIncludeMe] = React.useState(true);
  const [submittedFormValues, setSubmittedFormValues] = React.useState<null | {
    note: string,
    contacts: {name: string, amt: number, currency: string}[],
  }>(null);
  const contactsListRef = React.useRef();
  const shakeRef = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    getTxnDetails();
  }, []);

  const getTxnDetails = async () => {
    const {id} = props.route.params;
    try {
      const response = await API.API_Calls.Transfers.transactionDetails({
        walletNumber: userWallets[0].id,
        trxRefNum: id,
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }

      Util.Functions.LayoutAnimation('spring', true);
      setTxnDetails({
        txnId: response.body.transactionReferenceId,
        merchantName:
          i18n.language === 'ar'
            ? response.body.counterpartPartyNameAr
            : response.body.counterpartPartyNameEn,
        amount: response.body.amount.value,
        type: response.body.transactionRequestType,
        date: response.body.transactionDateAndTime,
      });
      addNewContactToggle();
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
      goBack();
    }
  };

  const addNewContactToggle = () => {
    setIsContactsOpen(!isContactsOpen);
  };

  const closeContactPage = (contacts) => {
    if (contacts) {
      setSelectedContacts(contacts);
    }
    contactsListRef.current.onClose();
  };

  const closeConfirmPage = (withSuccess: boolean) => {
    setSubmittedFormValues(null);
    if (withSuccess) {
      props.navigation.navigate(PrivateRoutes.DASHBOARD.DASHBOARD);
    }
  };

  /**
   * On submit
   * @param values
   * @returns {Promise<unknown>|*}
   */
  const onSubmit = (values) => {
    const selectedUsersInfo = [];
    for (const mobile in values.amt) {
      const contactDetails = getContactImgAndName(mobile);
      selectedUsersInfo.push({
        mobile: mobile,
        name: contactDetails?.name,
        amt: values.amt[mobile],
        currency: Util.Constants.CURRENCY,
      });
    }
    const total = _.sumBy(selectedUsersInfo, (x) => parseFloat(x.amt));

    if (total > parseFloat(txnDetails.amount)) {
      dispatch(SetToast(t('splitBill.messages.1'), 'warning'));
      return Promise.resolve();
    }

    const x = {note: values.note, contacts: selectedUsersInfo};
    setSubmittedFormValues(x);
    return Promise.resolve();
  };

  const goBack = () => {
    if (props.navigation.canGoBack()) {
      props.navigation.goBack();
    } else {
      props.navigation.reset({
        index: 0,
        routes: [{name: PrivateRoutes.DASHBOARD.DASHBOARD}],
      });
    }
  };

  const onTabChange = (id: string) => {
    setSelectedTab(id);
  };

  const changeIncludeMeFlag = () => {
    Util.Functions.LayoutAnimation('easeInEaseOut');
    setIncludeMe(!includeMe);
  };

  const renderFirstRow = () => {
    //todo check with BE - branch name is not coming
    return {
      leftValue: `${txnDetails.merchantName}`,
      rightValue: {
        val: Util.Functions.MoneyFormat(txnDetails.amount),
        currency: t('general.sar'),
      },
    };
  };

  const renderSecondRow = () => {
    return {
      leftValue: Util.Functions.GetTxnType(txnDetails.type),
      rightValue: Util.Functions.DateTimeFormat(txnDetails.date, false),
    };
  };

  const getContactImgAndName = (mobile: string) => {
    const user =
      optimizedContacts !== undefined ? optimizedContacts[mobile] : undefined;
    if (user) {
      return {img: user.img, name: user.fullName};
    } else {
      return null;
    }
  };

  /**
   * check if we have to remove field and return true in case we removed any and false if there is nothing removed
   * will check the return value and based on it will enable or disable shake animation
   * @param values
   * @param setFieldValue
   * @returns {boolean}
   */
  const removeFields = (values, setFieldValue): boolean => {
    const finalList = {};
    for (const mobileNumber in values.amt) {
      if (selectedContacts.indexOf(mobileNumber) > -1) {
        finalList[mobileNumber] = values.amt[mobileNumber];
      }
    }
    if (
      values.amt &&
      Object.keys(values.amt).length !== Object.keys(finalList).length
    ) {
      setFieldValue('amt', finalList);
      return true;
    }
    return false;
  };

  return (
    <>
      <PageContainer
        {...getTestId('PageContainer.5357b58b-f8f9-4a85-8b1a-4571f42e5fc7')}
        withPadding={false}
        bgColor={AppStylesV2.background_light}>
        <AppHeader
          leftIcon={{icon: 'Back', action: goBack}}
          headerText={t('splitBill.splitBill')}
        />
        <Form
          {...getTestId('Form.28402eef-d474-4250-9b31-ed6b3b9c7afd')}
          initialValues={{mobile: '', id: ''}}
          onSubmit={onSubmit}>
          {({handleSubmit, isSubmitting, values, setFieldValue}) => {
            //check if a mobile number removed from selectedContacts list & remove it from form values
            const result = removeFields(values, setFieldValue);
            //calculate total entered amount and pass it to my contribution row
            let sum = 0;
            for (const mob in values.amt) {
              sum += parseFloat(values.amt[mob]);
            }
            return (
              <FormBody
                {...getTestId('FormBody.e70578ac-9677-4cf6-86b0-2726acf9dcae')}
                handleKeyboard={true}
                handlebackgroundColor={true}>
                {txnDetails === null ? (
                  <ActivityIndicator
                    {...getTestId(
                      'ActivityIndicator.11e6039a-c798-4f60-8468-baa1d108acdb'
                    )}
                    color={AppStylesV2.primary}
                  />
                ) : (
                  <>
                    <View
                      {...getTestId(
                        'View.11050f31-4e77-446b-8b3d-f0fd01b522e4'
                      )}
                      style={{flex: 1}}>
                      <Title
                        {...getTestId(
                          'Title.3330466b-af02-4c91-b72e-69b7e686e8d0'
                        )}
                        title={t('splitBill.billDetails')}
                        style={{marginBottom: 10}}
                      />
                      <ListView_FlatListItemTransactional
                        {...getTestId(
                          'ListView_FlatListItemTransactional.eb49cd5f-87be-4316-b2a0-ac1deba74f0c'
                        )}
                        iconType={'text'}
                        id={txnDetails.txnId}
                        firstRow={renderFirstRow()}
                        secRow={renderSecondRow()}
                        transactionType={txnDetails.type}
                      />
                      <Title
                        {...getTestId(
                          'Title.b2c2a95e-a0e2-41f9-8939-57a9cde1c7c4'
                        )}
                        title={t('splitBill.splitBillBetween')}
                        style={{marginBottom: 20}}
                      />
                      <Tabs
                        {...getTestId(
                          'Tabs.d124edc0-c7af-4133-8fe6-5d8162e2af63'
                        )}
                        onPress={onTabChange}
                        items={[t('splitBill.splitEven'), t('splitBill.byAmt')]}
                        type={0}
                        activeTab={selectedTab}
                      />
                      {includeMe === true && (
                        <SplitBill_ContactsInput
                          {...getTestId(
                            'SplitBill_ContactsInput.aeef4335-502f-4054-8ec3-b1a28768d5b8'
                          )}
                          shakeRef={shakeRef}
                          selectedTab={selectedTab}
                          values={values}
                          txnAmt={txnDetails.amount}
                          selectedContacts={selectedContacts}
                          setSelectedContacts={setSelectedContacts}
                          setFieldValue={setFieldValue}
                          isMyContribution={true}
                          totalAmt={sum}
                          name={t('splitBill.you')}
                          mobile={t('splitBill.contribution')}
                          img={
                            userProfilePic
                              ? Util.Functions.GetProfileImageURI(
                                  userProfilePic,
                                  'small'
                                )
                              : null
                          }
                        />
                      )}

                      {selectedContacts.map((mobile) => (
                        <SplitBill_ContactsInput
                          {...getTestId(
                            'SplitBill_ContactsInput.689344f7-7956-47f9-b89d-ba2eff8ad43e'
                          )}
                          selectedTab={selectedTab}
                          values={values}
                          includeMe={includeMe}
                          txnAmt={txnDetails.amount}
                          selectedContacts={selectedContacts}
                          setSelectedContacts={setSelectedContacts}
                          setFieldValue={setFieldValue}
                          isMyContribution={false}
                          totalAmt={sum}
                          name={getContactImgAndName(mobile).name}
                          mobile={mobile}
                          img={getContactImgAndName(mobile).img}
                        />
                      ))}
                      {selectedContacts.length > 1 && (
                        <View
                          {...getTestId(
                            'View.a11e6cc5-983c-4037-8182-35d6f2270225'
                          )}
                          style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            marginTop: 10,
                          }}>
                          <Text
                            {...getTestId(
                              'Text.1d69b5e9-b7c3-4f42-8dd0-c00ceaffaa3d'
                            )}
                            size={5}>
                            {t('splitBill.includeMe')}
                          </Text>
                          <Switcher
                            {...getTestId(
                              'Switcher.4fbe7cb2-3a36-418a-921c-d564d90288e5'
                            )}
                            value={includeMe}
                            upperFunction={changeIncludeMeFlag}
                          />
                        </View>
                      )}
                      <TouchableOpacity
                        {...getTestId(
                          'TouchableOpacity.f41249cd-32fe-4560-a3a8-eca48e63c644'
                        )}
                        onPress={addNewContactToggle}
                        hitSlop={{top: 10, bottom: 10, left: 5, right: 5}}
                        style={style.addIconContainer}>
                        <Button_Icon
                          style={style.addIcon}
                          icon={'Plus'}
                          color={AppStylesV2.content_inverted}
                          size={15}
                          onPress={addNewContactToggle}
                        />
                        <Text
                          {...getTestId(
                            'Text.89ec0ced-d828-4df7-a974-4ec7d6bb125e'
                          )}
                          size={4}
                          style={{
                            color: AppStylesV2.primary,
                            marginLeft: 5,
                          }}>
                          {t('splitBill.AddNewContact')}
                        </Text>
                      </TouchableOpacity>
                      <Field
                        {...getTestId(
                          'Field.be59a36b-4afa-4ed0-964e-f042b0fb48f7'
                        )}
                        name={'note'}
                        component={InputField}
                        label={t('splitBill.note')}
                        style={{marginTop: 30}}
                        placeholder={t('splitBill.note')}
                      />
                    </View>
                    <Button
                      label={t('splitBill.next')}
                      action={handleSubmit}
                      disabled={isSubmitting || selectedContacts.length === 0}
                      style={{marginTop: 30}}
                    />
                  </>
                )}
              </FormBody>
            );
          }}
        </Form>
      </PageContainer>
      {isContactsOpen === true && (
        <SliderModal
          {...getTestId('SliderModal.f9304d18-b96a-4abc-8a0e-a2e16b405e5c')}
          ref={contactsListRef}
          onClose={addNewContactToggle}
          isModal={true}
          closeOnClickOutside={false}
          heightSizes={[Util.Functions.GetDeviceDimensions().height]}
          selectedHeightIndex={1}>
          <Pages_URPayContacts
            {...getTestId(
              'Pages_URPayContacts.379d5e32-cfbf-4454-ac87-51b6d48f1d0b'
            )}
            txnType={'split'}
            selectedContactsList={selectedContacts}
            close={closeContactPage}
            onContactSelect={setSelectedContacts}
          />
        </SliderModal>
      )}
      {submittedFormValues !== null && (
        <SplitBill_Confirmation
          {...getTestId(
            'SplitBill_Confirmation.cc5d3f57-e743-4a32-b7b0-59ef6bd8d5d6'
          )}
          close={closeConfirmPage}
          billRef={txnDetails.txnId}
          totalAmt={txnDetails.amount}
          merchantName={txnDetails.merchantName}
          note={submittedFormValues.note}
          purpose={'001'}
          contacts={submittedFormValues.contacts}
        />
      )}
    </>
  );
};
