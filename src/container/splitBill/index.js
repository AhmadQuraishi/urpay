// @flow
import * as React from 'react';
import {View} from 'react-native';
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
    const [selectedTab, setSelectedTab] = React.useState<number>(0);
    const [isContactsOpen, setIsContactsOpen] = React.useState(false);
    const [selectedContacts, setSelectedContacts] = React.useState([]);
    const contactsListRef = React.useRef();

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
            console.log('--->', contacts);
        }
        contactsListRef.current.onClose();
    };


    const onSubmit = (values) => {
        console.log(values);
    };

    const goBack = () => {
        props.navigation.goBack();
    };

    const onTabChange = (id: string) => {
        setSelectedTab(id);
    };


    const renderFirstRow = () => {
        return (
            {
                leftValue: `${txnDetails.merchantName} - ${txnDetails.branchName}`,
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

    const getContactImg = (mobile: string) => {
        const user = _.find(reduxState.ContactsList, {mobile: mobile});
        if (user) {
            return user.img;
        } else {
            return null;
        }
    };

    const renderItem = (item: { isMyContribution: boolean, totalAmt: number, setFieldValue: (fieldName: string, value: string)=>void, name: string, mobile: string, img: string, isDisabled: boolean, }) => {
        const removeItem = (mobile: string) => {
            const selectedIndex = selectedContacts.indexOf(mobile);
            let copyItem = [...selectedContacts];
            copyItem.splice(selectedIndex, 1);
            Util.Functions.LayoutAnimation('easeInEaseOut');
            item.setFieldValue(`amt.${mobile}`, undefined);
            setSelectedContacts(copyItem);
        };

        const profileImgType = item.img ? 'img' : 'text';
        return (
            <View style={style.splitBillItemContainer}>
                <View style={style.splitBillItemLeft}>
                    <CircleIconView type={profileImgType} size={40} label={item.name}
                                    icon={{name: item.img, color: '#fff'}}
                                    bg={Util.Functions.GetNameBgColor(item.name)}/>
                    <View style={{justifyContent: 'center', marginLeft: 5}}>
                        <Text size={5} weight={'regular'}>{item.name}</Text>
                        <Text size={3} weight={'light'}>{item.mobile}</Text>
                    </View>
                </View>
                <View style={{flexDirection: 'row', justifyContent: 'center', alignItems: 'center'}}>
                    <View style={{minWidth: 100, alignItems: 'flex-end'}}>
                        {
                            item.isMyContribution === true ?
                                <Amount amountSize={10} currencySize={3}
                                        amountStyle={{color: item.totalAmt > txnDetails.amount ? AppStyles.secondary_color_3 : AppStyles.base_color_1}}
                                        currencyStyle={{color: item.totalAmt > txnDetails.amount ? AppStyles.secondary_color_3 : AppStyles.base_color_1}}
                                        amount={Util.Functions.MoneyFormat(txnDetails.amount - (item.totalAmt || 0))}
                                        currency={'sar'}/>
                                :
                                <>
                                    <Text style={style.splitBillItemCurrency}>{Util.Constants.CURRENCY}</Text>
                                    <Field name={`amt.${item.mobile}`} disabled={item.isDisabled === true}
                                           inputFieldStyle={{height: 40, minWidth: 100}}
                                           component={InputField} keyboardType={'numeric'}
                                           placeholder={'0.00'}/>
                                </>
                        }
                    </View>
                    {
                        item.isMyContribution === true ? null :
                            <Button_Icon icon={'Delete'} color={AppStyles.secondary_color_3} size={15}
                                         onPress={removeItem.bind(this, item.mobile)}
                                         style={{marginLeft: 10}}/>
                    }
                </View>
            </View>
        );
    };
    return (
        <>
            <PageContainer withPadding={false}>
                <AppHeader leftIcon={{icon: 'Back', action: goBack}} headerText={t('splitBill.splitBill')}/>
                <Form initialValues={{mobile: '', id: ''}} onSubmit={onSubmit}>
                    {
                        ({handleSubmit, isSubmitting, values, setFieldValue}) => {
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
                                                    <ListView_FlatListItemTransactional iconType={'text'}
                                                                                        id={txnDetails.txnId}
                                                                                        firstRow={renderFirstRow()}
                                                                                        secRow={renderSecondRow()}
                                                                                        transactionType={txnDetails.type}/>
                                                    <Title title={t('splitBill.splitBillBetween')}
                                                           style={{marginBottom: 20}}
                                                           action={{label: 'Add New', action: addNewContactToggle}}/>
                                                    <Tabs onPress={onTabChange}
                                                          items={[t('splitBill.splitEven'), t('splitBill.byAmt')]}
                                                          type={0}
                                                          activeTab={selectedTab}/>
                                                    {
                                                        renderItem({
                                                            isMyContribution: true,
                                                            totalAmt: sum,
                                                            name: 'You',
                                                            mobile: 'Contripution',
                                                            isDisabled: true,
                                                            img: reduxState.UserDetails.profilePic ? Util.Functions.GetProfileImageURI(reduxState.UserDetails.profilePic, 'small') : null,
                                                        })
                                                    }
                                                    {
                                                        selectedContacts.map(mobile => (
                                                            renderItem({
                                                                name: 'Khaled Jabari',
                                                                mobile: mobile,
                                                                img: getContactImg(mobile),
                                                                isDisabled: false,
                                                                setFieldValue: setFieldValue,
                                                            })
                                                        ))
                                                    }
                                                    <Field name={'note'} component={InputField} label={'Note'}
                                                           style={{marginTop: 30}}/>
                                                </View>
                                                <Button label={'Next'} action={handleSubmit} disabled={isSubmitting}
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
        </>
    );
};
