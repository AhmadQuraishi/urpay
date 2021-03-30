// @flow
import * as React from 'react';
import {Animated, TouchableOpacity, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import _ from 'lodash';
import style from './style';
import API from '../../api';
import PageContainer from '../../components/PageContainer';
import {AppHeader} from '../../components/AppHeader';
import {useTranslation} from 'react-i18next';
import {Title} from '../../components/Title';
import {ListView_FlatListItemTransactional} from '../../components/listView.FlatListItemTransactional';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {SetToast} from '../../redux/redux.actions/setToast';
import {ActivityIndicator} from '../../components/ActivityIndicator';
import {AppStyles} from '../../App.style';
import {Util} from '../../util';
import {Tabs} from '../../components/Tabs';
import Text from '../../components/Text';
import {Field} from 'formik';
import InputField from '../../components/inputFields/TextInputField';
import {Form} from '../../components/Form';
import FormBody from '../../components/FormBody';
import Button from '../../components/Button';
import {Pages_URPayContacts} from '../../components/Pages.URPayContacts';
import {SliderModal} from '../../components/SliderModal';
import {Button_Icon} from '../../components/Button.Icon';
import {Requests_BulkRequest_ContactsInput} from './contactsInputs';
import {Requests_BulkRequest_Confirmation} from './confirmation';
import {PrivateRoutes} from '../../routes/RoutesList';
import Switcher from '../../components/inputFields/Switcher';
import {Amount} from '../../components/Amount';
import {SetIsTabsShowing} from '../../redux/redux.actions/setIsMenuShow';

type Props = {
    route: {
        params: { id: string }
    }
};
export const Requests_BulkRequest = (props: Props) => {
    const {t, i18n} = useTranslation();
    const reduxState: ReducerTypes = useSelector(state => state);
    const dispatch = useDispatch();
    //check items in <Tabs> component to know the meaning of value
    const [requestAmount, setRequestAmount] = React.useState('0');
    const [selectedTab, setSelectedTab] = React.useState<number>(0);
    const [isContactsOpen, setIsContactsOpen] = React.useState(false);
    const [selectedContacts, setSelectedContacts] = React.useState([]);
    const [includeMe, setIncludeMe] = React.useState(true);
    const [submittedFormValues, setSubmittedFormValues] = React.useState<null | { note: string, total: number | string, contacts: { name: string, amt: number, currency: string }[] }>(null);
    const contactsListRef = React.useRef();
    const shakeRef = React.useRef(new Animated.Value(0)).current;

    React.useEffect(() => {
        const unmountOnFocus = props.navigation.addListener('focus', () => {
            dispatch(SetIsTabsShowing(false));

            setTimeout(() => {
                setIsContactsOpen(true);
            }, 1000);
        });
        const unmountOnBlur = props.navigation.addListener('blur', () => {
            setSelectedContacts([]);
            setIncludeMe(true);
            dispatch(SetIsTabsShowing(true));
        });
        return (() => {
            unmountOnBlur();
            unmountOnFocus();
        });
    }, []);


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
            if (mobile === 'myContribution') {
                continue;
            }
            const contactDetails = getContactImgAndName(mobile);
            selectedUsersInfo.push({
                mobile: mobile,
                name: contactDetails?.name,
                amt: values.amt[mobile],
                currency: Util.Constants.CURRENCY,
            });
        }

        const total = _.sumBy(selectedUsersInfo, x => (parseFloat(x.amt)));
        const x = {note: values.note, contacts: selectedUsersInfo, total: total};
        setSubmittedFormValues(x);
        return Promise.resolve();
    };

    const goBack = () => {
        if (props.navigation.canGoBack()) {
            props.navigation.goBack();
        } else {
            props.navigation.reset({index: 0, routes: [{name: PrivateRoutes.DASHBOARD.DASHBOARD}]});
        }
    };

    const onTabChange = (id: string) => {
        setSelectedTab(id);
    };


    const changeIncludeMeFlag = () => {
        Util.Functions.LayoutAnimation('easeInEaseOut');
        setIncludeMe(!includeMe);
    };


    const getContactImgAndName = (mobile: string) => {
        const user = _.find(reduxState.ContactsList, {mobile: mobile});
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

        //don't remove myContribution from the list
        if (values.amt?.myContribution && includeMe === true) {
            finalList['myContribution'] = values.amt.myContribution;
        }
        if (values.amt && Object.keys(values.amt).length !== Object.keys(finalList).length) {
            setFieldValue('amt', finalList);
            return true;
        }
        return false;
    };


    return (
        <>
            <PageContainer withPadding={false} bgColor={AppStyles.body_bg_color_5}>
                <AppHeader leftIcon={{icon: 'Back', action: goBack}} headerText={'Request Money'}/>
                <Form initialValues={{mobile: '', id: ''}} onSubmit={onSubmit}>
                    {
                        ({handleSubmit, isSubmitting, values, setFieldValue}) => {
                            //check if a mobile number removed from selectedContacts list & remove it from form values
                            const result = removeFields(values, setFieldValue);
                            //calculate total entered amount and pass it to my contribution row
                            let sum = 0;
                            for (const mob in values.amt) {
                                sum += parseFloat(values.amt[mob]);
                            }

                            if (isNaN(sum)) {
                                sum = 0;
                            }
                            return (
                                <FormBody handleKeyboard={true}>
                                    <>
                                        <View style={{flex: 1}}>
                                            <View style={{
                                                flexDirection: 'row',
                                                justifyContent: 'space-between',
                                                alignItems: 'center',
                                                marginBottom: 20,
                                            }}>
                                                <Title title={'Total Amount'}/>
                                                {
                                                    selectedTab === 1 ?
                                                        <Amount amountSize={10} currencySize={3}
                                                                amountStyle={{color: AppStyles.base_color_1}}
                                                                currencyStyle={{color: AppStyles.base_color_1}}
                                                                amount={Util.Functions.MoneyFormat(sum)}
                                                                currency={'sar'}/>
                                                        :
                                                        <Field name={'txnAmt'} component={InputField}
                                                               placeholder={'0.00'} keyboardType={'numeric'}
                                                               style={{minWidth: 100}}/>
                                                }
                                            </View>

                                            {
                                                (selectedContacts.length > 1) &&
                                                <>
                                                    <Title title={'Split Between'}
                                                           style={{marginBottom: 20}}/>
                                                    <Tabs onPress={onTabChange}
                                                          items={[t('splitBill.splitEven'), t('splitBill.byAmt')]}
                                                          type={0}
                                                          activeTab={selectedTab}/>
                                                </>
                                            }

                                            {
                                                includeMe === true && selectedContacts.length > 1 &&
                                                <Requests_BulkRequest_ContactsInput
                                                    shakeRef={shakeRef}
                                                    selectedTab={selectedTab}
                                                    values={values}
                                                    includeMe={includeMe}
                                                    txnAmt={values.txnAmt}
                                                    changeIncludeMe={changeIncludeMeFlag}
                                                    selectedContacts={selectedContacts}
                                                    setSelectedContacts={setSelectedContacts}
                                                    setFieldValue={setFieldValue}
                                                    isMyContribution={true}
                                                    totalAmt={sum}
                                                    name={t('splitBill.you')}
                                                    mobile={t('splitBill.contribution')}
                                                    img={reduxState.UserDetails.profilePic ? Util.Functions.GetProfileImageURI(reduxState.UserDetails.profilePic, 'small') : null}
                                                />
                                            }

                                            {
                                                selectedContacts.map((mobile, index) => (
                                                    <Requests_BulkRequest_ContactsInput
                                                        key={index}
                                                        selectedTab={selectedTab}
                                                        includeMe={includeMe}
                                                        values={values}
                                                        txnAmt={values.txnAmt}
                                                        selectedContacts={selectedContacts}
                                                        setSelectedContacts={setSelectedContacts}
                                                        setFieldValue={setFieldValue}
                                                        isMyContribution={false}
                                                        totalAmt={sum}
                                                        name={getContactImgAndName(mobile).name}
                                                        mobile={mobile}
                                                        img={getContactImgAndName(mobile).img}/>
                                                ))
                                            }
                                            {
                                                selectedContacts.length > 1 &&
                                                <View style={{
                                                    flexDirection: 'row',
                                                    justifyContent: 'space-between',
                                                    alignItems: 'center',
                                                    marginTop: 10,
                                                }}>
                                                    <Text size={5}>Include Me</Text>
                                                    <Switcher
                                                        value={includeMe}
                                                        upperFunction={changeIncludeMeFlag}
                                                    />
                                                </View>
                                            }
                                            <TouchableOpacity onPress={addNewContactToggle}
                                                              hitSlop={{top: 10, bottom: 10, left: 5, right: 5}}
                                                              style={style.addIconContainer}>
                                                <Button_Icon style={style.addIcon} icon={'Plus'}
                                                             color={AppStyles.base_color_10} size={15}
                                                             onPress={addNewContactToggle}/>
                                                <Text size={4}
                                                      style={{color: AppStyles.primary_color_2, marginLeft: 5}}>Add
                                                    new contact</Text>
                                            </TouchableOpacity>
                                            <Field name={'note'} component={InputField} label={'Note'}
                                                   style={{marginTop: 30}} placeholder={'Note'}/>
                                        </View>
                                        <Button label={'Next'} action={handleSubmit}
                                                disabled={isSubmitting || selectedContacts.length === 0}
                                                style={{marginTop: 30}}/>
                                    </>
                                </FormBody>
                            );
                        }
                    }
                </Form>
            </PageContainer>
            {
                isContactsOpen === true &&
                <SliderModal ref={contactsListRef} onClose={addNewContactToggle} isModal={true}
                             closeOnClickOutside={false}
                             heightSizes={[Util.Functions.GetDeviceDimensions().height]} selectedHeightIndex={1}>
                    {/*<Pages_URPayContacts txnType={'split'} selectedContactsList={selectedContacts}*/}
                    {/*                     close={closeContactPage}/>*/}
                </SliderModal>
            }
            {
                submittedFormValues !== null &&
                <Requests_BulkRequest_Confirmation close={closeConfirmPage} billRef={'11'}
                                                   totalAmt={submittedFormValues.total}
                                                   merchantName={'This request is not for a specific transaction'}
                                                   note={submittedFormValues.note}
                                                   purpose={'001'}
                                                   contacts={submittedFormValues.contacts}/>
            }
        </>
    );
};
