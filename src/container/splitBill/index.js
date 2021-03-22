// @flow
import * as React from 'react';
import {View, Animated, TouchableOpacity} from 'react-native';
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
import {CircleIconView} from '../../components/CircleIconView';
import Text from '../../components/Text';
import {Field} from 'formik';
import InputField from '../../components/inputFields/TextInputField';
import {Form} from '../../components/Form';
import FormBody from '../../components/FormBody';
import Button from '../../components/Button';
import {Pages_URPayContacts} from '../../components/Pages.URPayContacts';
import {SliderModal} from '../../components/SliderModal';
import Icon from '../../components/Icons';
import {Button_Icon} from '../../components/Button.Icon';
import {Amount} from '../../components/Amount';
import {SplitBill_ContactsInput} from './contactsInputs';
import {SplitBill_Confirmation} from './confirmation';
import {PrivateRoutes} from '../../routes/RoutesList';
import Switcher from '../../components/inputFields/Switcher';

type Props = {
    route: {
        params: { id: string }
    }
};
export const SplitBill = (props: Props) => {
    const {t, i18n} = useTranslation();
    const reduxState: ReducerTypes = useSelector(state => state);
    const dispatch = useDispatch();
    const [txnDetails, setTxnDetails] = React.useState<null | { txnId: string, type: string, date: string, merchantName: string, branchName?: string, amount: string }>(null);
    //check items in <Tabs> component to know the meaning of value
    const [selectedTab, setSelectedTab] = React.useState<number>(0);
    const [isContactsOpen, setIsContactsOpen] = React.useState(false);
    const [selectedContacts, setSelectedContacts] = React.useState([]);
    const [includeMe, setIncludeMe] = React.useState(true);
    const [submittedFormValues, setSubmittedFormValues] = React.useState<null | { note: string, contacts: { name: string, amt: number, currency: string }[] }>(null);
    const contactsListRef = React.useRef();
    const shakeRef = React.useRef(new Animated.Value(0)).current;

    React.useEffect(() => {
        getTxnDetails();
    }, []);

    const getTxnDetails = async () => {
        const {id} = props.route.params;
        try {
            const response = await API.API_Calls.Transfers.transactionDetails({
                walletNumber: reduxState.UserDetails.wallets[0].id,
                trxRefNum: id,
            });
            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                return;
            }

            Util.Functions.LayoutAnimation('spring');
            setTxnDetails({
                txnId: response.body.transactionReferenceId,
                merchantName: i18n.language === 'ar' ? response.body.counterpartPartyNameAr : response.body.counterpartPartyNameEn,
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
        const total = _.sumBy(selectedUsersInfo, x => (parseFloat(x.amt)));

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


    const renderFirstRow = () => {
        //todo check with BE - branch name is not coming
        return (
            {
                leftValue: `${txnDetails.merchantName}`,
                rightValue: {
                    val: Util.Functions.MoneyFormat(txnDetails.amount),
                    currency: t('general.sar'),
                },
            }
        );
    };

    const renderSecondRow = () => {
        return (
            {
                leftValue: Util.Functions.GetTxnType(txnDetails.type),
                rightValue: Util.Functions.DateTimeFormat(txnDetails.date, false),
            }
        );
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
        if (values.amt && Object.keys(values.amt).length !== Object.keys(finalList).length) {
            setFieldValue('amt', finalList);
            return true;
        }
        return false;
    };


    return (
        <>
            <PageContainer withPadding={false} bgColor={AppStyles.body_bg_color_5}>
                <AppHeader leftIcon={{icon: 'Back', action: goBack}} headerText={t('splitBill.splitBill')}/>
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
                            return (
                                <FormBody handleKeyboard={true}>
                                    {
                                        txnDetails === null ?
                                            <ActivityIndicator color={AppStyles.primary_color_2}/>
                                            :
                                            <>
                                                <View style={{flex: 1}}>
                                                    <Title title={t('splitBill.billDetails')}
                                                           style={{marginBottom: 10}}/>
                                                    <ListView_FlatListItemTransactional
                                                        iconType={'text'}
                                                        id={txnDetails.txnId}
                                                        firstRow={renderFirstRow()}
                                                        secRow={renderSecondRow()}
                                                        transactionType={txnDetails.type}
                                                    />
                                                    <Title title={t('splitBill.splitBillBetween')}
                                                           style={{marginBottom: 20}}
                                                           action={{label: 'Add New', action: addNewContactToggle}}/>
                                                    <Tabs onPress={onTabChange}
                                                          items={[t('splitBill.splitEven'), t('splitBill.byAmt')]}
                                                          type={0}
                                                          activeTab={selectedTab}/>
                                                    {
                                                        includeMe === true &&
                                                        <SplitBill_ContactsInput
                                                            shakeRef={shakeRef}
                                                            selectedTab={selectedTab} values={values}
                                                            txnAmt={txnDetails.amount}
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
                                                        selectedContacts.map(mobile => (
                                                            <SplitBill_ContactsInput selectedTab={selectedTab}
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
                                    }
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
                        <Pages_URPayContacts txnType={'split'} selectedContactsList={selectedContacts}
                        close={closeContactPage}/>
                        </SliderModal>
                    }
                    {
                        submittedFormValues !== null &&
                        <SplitBill_Confirmation close={closeConfirmPage} billRef={txnDetails.txnId} totalAmt={txnDetails.amount}
                        merchantName={txnDetails.merchantName} note={submittedFormValues.note}
                        purpose={'001'}
                        contacts={submittedFormValues.contacts}/>
                    }
                        </>
                        );
                    }
;
