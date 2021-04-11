// @flow
import * as React from 'react';
import {Modal, View} from 'react-native';
import _ from 'lodash';
import style from './style';
import API from '../../api';
import FormBody from '../../components/FormBody';
import {Form} from '../../components/Form';
import {Beneficiaries_SendMoney_Context} from './index';
import {Field} from 'formik';
import InputField from '../../components/inputFields/TextInputField';
import Button from '../../components/Button';
import {useTranslation} from 'react-i18next';
import {Util} from '../../util';
import {useDispatch} from 'react-redux';
import {SetToast} from '../../redux/redux.actions/setToast';
import {TransferProcess} from '../../components/TransferProcess';
import type {Beneficiaries_SendMoney_Context_Type} from './index';
import {SelectInput} from '../../components/inputFields/SelectInput';
import {useNavigation} from '@react-navigation/core';
import Switcher from '../../components/inputFields/Switcher';
import Text from '../../components/Text';
import {Loader} from '../../components/Loader';
import {PrivateRoutes} from '../../routes/RoutesList';

type Props = {};
export type BeneficiaryDataTobeSharedType = {
    nickName: string,
    iban: string,
    fullName: string,
    relationship: string,
    otherRelationship: string,
    bankCode: string,
    bankName: string,
    type: string,
}
export const LocalTransfer_OtherBanks = (props: Props) => {
    const Beneficiaries_SendMoney_States: Beneficiaries_SendMoney_Context_Type = React.useContext(Beneficiaries_SendMoney_Context);
    const navigation = useNavigation();
    const [isLoading, setIsLoading] = React.useState(false);
    const [showEnterAmt, setShowEnterAmt] = React.useState(false);
    const [initialValues, setInitialValues] = React.useState({
        bankCode: '',
        iban: '',
        fullName: '',
        bankCode: '',
        nickname: '',
        relationship: '',
        isSaved: 'false',
        other: '',
    });
    const [banksList, setBanksList] = React.useState(null);
    const beneficiaryDetails = React.useRef<{ iban: string, fullName: string }>(null);
    const {t, i18n} = useTranslation();
    const dispatch = useDispatch();

    React.useEffect(() => {
        getBanksList();
        return (() => {
            beneficiaryDetails.current = null;
        });
    }, []);


    const getBanksList = async () => {
        try {
            setIsLoading(true);
            const response = await API.API_Calls.General.getBanksList();
            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'warning'));
                setIsLoading(false);
                return;
            }

            const list = response.body.map(x => {
                const label = i18n.language === 'ar' ? x.nameAr : x.nameEn;
                const value = x.id;
                return {label, value};
            });
            setIsLoading(false);
            setBanksList(list);
        } catch (e) {
            setIsLoading(false);
            dispatch(SetToast(API.getErrorMessage(response.errorCode), 'warning'));
        }
    };

    const closeTxn = React.useCallback((isFinished) => {
        if (beneficiaryDetails.current !== null && isFinished !== true) {
            navigation.goBack();
            setShowEnterAmt(false);
            return;
        }
        beneficiaryDetails.current = null;
        setShowEnterAmt(false);
        //check if the transaction finished
        if (isFinished) {
            //todo check why the field is not cleared
            setInitialValues({mobile: ''});
            navigation.reset({index: 0, routes: [{name: 'Dashboard'}]});
        }
    }, []);

    const validateOther = (value) => {
        if (!value) {
            return (t('general.messages.1'));
        }
    };

    const onSubmit = (values: { iban: string, fullName: string, relationship: string, bankCode: string, bankName?: string, nickname: string, isSaved: 'true' | 'false', withSend: 'true' | 'false' }) => {
        return new Promise(async (resolve, reject) => {
            try {
                if (values.isSaved === 'true') {
                    //Save beneficiary
                    const response = await API.API_Calls.Beneficiaries.validateBeneficiary({
                        accountHolderName: values.fullName,
                        bankId: values.bankCode,
                        iban: values.iban,
                        nickName: values.nickname,
                        relationship: values.relationship,
                        type: API.CONSTANTS.BENEFICIARIES_TYPE.LOCAL,
                    });
                    resolve();
                    if (response.withError === true) {
                        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'warning'));
                        return;
                    }

                    //start transfer process
                    if (values.withSend === 'true') {
                        //send to specific beneficiary without save.
                        //this is not used after we changed the flow based on user story
                        beneficiaryDetails.current = {
                            iban: values.iban,
                            fullName: values.fullName,
                            relationship: values.relationship,
                            otherRelationship: values.other,
                            bankCode: values.bankCode,
                        };
                        setShowEnterAmt(true);
                    } else {
                        resolve();
                        const bankDetails = _.find(banksList, {value: values.bankCode});
                        const relationShip = _.find(Util.Constants.RELATION_SHIP_LIST, {value: values.relationship});
                        navigation.push(PrivateRoutes.DASHBOARD.SEND_MONEY_ADD_BENEFICIARY_CONFIRM, {
                            pageTitle: t('moneyGram.confirm'),
                            profileShowingName: values.nickname,
                            profileShowingLetters: values.fullName,
                            details: [
                                {label: 'Full Name', value: values.fullName},
                                {label: 'IBAN', value: values.iban},
                                {label: 'Relationship', value: relationShip.label},
                                {label: 'Bank', value: bankDetails?.label},
                            ],
                            dataToSend: {
                                nickName: values.nickname,
                                iban: values.iban,
                                fullName: values.fullName,
                                relationship: values.relationship,
                                otherRelationship: values.other,
                                bankName: bankDetails?.label,
                                bankCode: values.bankCode,
                                type: API.CONSTANTS.BENEFICIARIES_TYPE.LOCAL,
                            },
                        });
                    }
                } else {
                    //send to specific beneficiary without save
                    beneficiaryDetails.current = {
                        iban: values.iban,
                        fullName: values.fullName,
                        relationship: values.relationship,
                        otherRelationship: values.other,
                        bankCode: values.bankCode,
                    };
                    setShowEnterAmt(true);
                }
            } catch (e) {
                dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
                resolve();
                console.log(e);
            }


        });
    };


    if (Beneficiaries_SendMoney_States.selectedTransferType !== 0 || Beneficiaries_SendMoney_States.selectedLocalTransferType !== 1) {
        return null;
    }

    return (
        <>
            <Form enableReinitialize={false} initialValues={initialValues}
                  validateSchema={Util.FormValidations.walletToBank} onSubmit={onSubmit}>
                {
                    ({handleSubmit, isSubmitting, values, setFieldValue}) => {
                        function withSend() {
                            setFieldValue('withSend', 'true');
                            handleSubmit();
                        }

                        function saveOnly() {
                            setFieldValue('withSend', 'false');
                            handleSubmit();
                        }

                        return (
                            <FormBody handleKeyboard={true} backgroundColor={'transparent'}>
                                <Field name={'bankCode'} placeholder={'Please Select'} type={'searchable'}
                                       keyboardType={'numeric'} style={style.fieldStyle} disabled={banksList === null}
                                       label={t('beneficiaries.bankCode')} component={SelectInput} options={banksList}/>
                                <Field name={'iban'} placeholder={'SAXX XXXX XXXX XXXX XXXX XXXX'} type={'default'}
                                       keyboardType={'default'} style={style.fieldStyle}
                                       label={t('beneficiaries.iban')} component={InputField}/>

                                <Field name={'fullName'} placeholder={t('beneficiaries.messages.1')} type={'text'}
                                       keyboardType={'default'} maxLength={50}
                                       label={t('beneficiaries.fullName')} style={style.fieldStyle}
                                       component={InputField}/>
                                <Field name={'relationship'} placeholder={t('beneficiaries.messages.2')}
                                       options={Util.Constants.RELATION_SHIP_LIST}
                                       label={t('beneficiaries.relationship')} style={style.fieldStyle}
                                       component={SelectInput}/>
                                {
                                    values.relationship === '005' &&
                                    <Field name={'other'} placeholder={t('beneficiaries.messages.5')} type={'text'}
                                           keyboardType={'default'}
                                           validate={validateOther}
                                           label={t('beneficiaries.other')} style={style.fieldStyle}
                                           component={InputField}/>
                                }
                                <View style={{
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                }}>
                                    <Text size={4}>
                                        Save this recipient
                                    </Text>
                                    <Field name={'isSaved'} placeholder={t('beneficiaries.messages.1')} type={'text'}
                                           keyboardType={'default'}
                                           label={'Save this recipient'} style={style.fieldStyle} component={Switcher}/>
                                </View>
                                {
                                    values.isSaved === 'true' &&
                                    <Field name={'nickname'} placeholder={t('beneficiaries.nickname')} type={'text'}
                                           keyboardType={'default'}
                                           maxLength={15}
                                           label={t('beneficiaries.nickname')} style={style.fieldStyle}
                                           component={InputField}/>
                                }

                                {
                                    values.isSaved === 'true' ?
                                        <>
                                            {/*<Button label={t('beneficiaries.saveAndSend')} action={withSend}*/}
                                            {/*        loading={isSubmitting && values.withSend === 'true'} shape={'round'}*/}
                                            {/*        type={'primary'}*/}
                                            {/*        style={{width: '100%', marginTop: 30}}*/}
                                            {/*        disabled={isSubmitting}/>*/}
                                            <Button label={t('beneficiaries.save')} action={saveOnly}
                                                    loading={isSubmitting && values.withSend === 'false'}
                                                    shape={'round'}
                                                    type={'primary'}
                                                    style={{width: '100%', marginTop: 10}}
                                                    disabled={isSubmitting}/>
                                        </>
                                        :
                                        <Button label={t('beneficiaries.next')} action={handleSubmit}
                                                loading={isSubmitting} shape={'round'}
                                                type={'primary'}
                                                style={{width: '100%', marginTop: 30}}
                                                disabled={isSubmitting}/>
                                }

                            </FormBody>
                        );
                    }
                }
            </Form>
            {
                showEnterAmt &&
                <TransferProcess transferType={'toBeneficiary'}
                                 amount={null}
                                 sendTo={beneficiaryDetails.current}
                                 close={closeTxn}/>
            }
            <Loader visible={isLoading}/>
        </>
    );
};
