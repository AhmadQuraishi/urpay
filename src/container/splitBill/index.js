// @flow
import * as React from 'react';
import {View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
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
    const [selectedContacts, setSelectedContacts] = React.useState(false);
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

    const closeContactPage = () => {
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

    const renderItem = (item: { name: string, mobile: string, img: string }) => {
        return (
            <View style={style.splitBillItemContainer}>
                <View style={style.splitBillItemLeft}>
                    <CircleIconView type={'text'} size={40} label={item.name} icon={{color: '#fff'}}
                                    bg={Util.Functions.GetNameBgColor(item.name)}/>
                    <View style={{justifyContent: 'center', marginLeft: 5}}>
                        <Text size={5} weight={'regular'}>{item.name}</Text>
                        <Text size={3} weight={'light'}>{item.mobile}</Text>
                    </View>
                </View>
                <View style={{width: 100}}>
                    <Text style={style.splitBillItemCurrency}>{Util.Constants.CURRENCY}</Text>
                    <Field name={`amt.${item.mobile}`} inputFieldStyle={{height: 40}}
                           component={InputField} keyboardType={'numeric'}
                           placeholder={'0.00'}/>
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
                        ({handleSubmit, isSubmitting}) => (
                            <FormBody handleKeyboard={true}>
                                <View style={{flex: 1}}>
                                    <Title title={t('splitBill.billDetails')} style={{marginBottom: 10}}/>
                                    {
                                        txnDetails === null ?
                                            <ActivityIndicator color={AppStyles.primary_color_2}/>
                                            :
                                            <ListView_FlatListItemTransactional iconType={'text'} id={txnDetails.txnId}
                                                                                firstRow={renderFirstRow()}
                                                                                secRow={renderSecondRow()}
                                                                                transactionType={txnDetails.type}/>
                                    }
                                    <Title title={t('splitBill.splitBillBetween')} style={{marginBottom: 20}}
                                           action={{label: 'Add New', action: addNewContactToggle}}/>
                                    <Tabs onPress={onTabChange} items={[t('splitBill.splitEven'), t('splitBill.byAmt')]}
                                          type={0}
                                          activeTab={selectedTab}/>

                                    {
                                        renderItem({name: 'Khaled Jabari', mobile: '+966508017835'})
                                    }
                                    {
                                        renderItem({name: 'Ahmed Dia', mobile: '+966508017835'})
                                    }
                                    {
                                        renderItem({name: 'Mohamed Khalil', mobile: '+966508017835'})
                                    }
                                    {
                                        renderItem({name: 'Ali Bashiti', mobile: '+966508017835'})
                                    }
                                    <Field name={'note'} component={InputField} label={'Note'} style={{marginTop: 30}}/>
                                </View>
                                <Button label={'Next'} action={handleSubmit} disabled={isSubmitting}
                                        style={{marginTop: 30}}/>
                            </FormBody>
                        )
                    }
                </Form>
            </PageContainer>
            {
                isContactsOpen === true &&
                <SliderModal ref={contactsListRef} onClose={addNewContactToggle} isModal={true}
                             closeOnClickOutside={false}
                             heightSizes={[Util.Functions.GetDeviceDimensions().height]} selectedHeightIndex={1}>
                    <Pages_URPayContacts txnType={'split'} close={closeContactPage}/>
                </SliderModal>
            }
        </>
    );
}
;
