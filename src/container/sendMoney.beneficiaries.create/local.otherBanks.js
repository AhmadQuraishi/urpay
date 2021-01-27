// @flow
import * as React from 'react';
import {Modal, View} from 'react-native';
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

type Props = {};
export const LocalTransfer_OtherBanks = (props: Props) => {
    const Beneficiaries_SendMoney_States: Beneficiaries_SendMoney_Context_Type = React.useContext(Beneficiaries_SendMoney_Context);
    const navigation = useNavigation();
    const [showEnterAmt, setShowEnterAmt] = React.useState(false);
    const [initialValues, setInitialValues] = React.useState({
        bankCode: '',
        iban: '',
        fullName: '',
        bankCode: '',
        nickname: '',
        isSaved: 'false',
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
            const response = await API.API_Calls.General.getBanksList();
            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'warning'));
                return;
            }

            const list = response.body.map(x => {
                const label = i18n.language === 'ar' ? x.nameAr : x.nameEn;
                const value = x.code;
                return {label, value};
            });
            setBanksList(list);
        } catch (e) {
            dispatch(SetToast(API.getErrorMessage(response.errorCode), 'warning'));
        }
    };

    const closeTxn = React.useCallback((isFinished) => {
        beneficiaryDetails.current = null;
        setShowEnterAmt(false);
        //check if the transaction finished
        if (isFinished) {
            //todo check why the field is not cleared
            setInitialValues({mobile: ''});
            navigation.reset({index: 0, routes: [{name: 'Dashboard'}]});
        }
    }, []);

    const onSubmit = React.useCallback((values: { iban: string, fullName: string, bankCode: string, bankName?: string, nickname: string, isSaved: stirng }) => {
        return new Promise(async (resolve, reject) => {
            resolve();
            beneficiaryDetails.current = {
                iban: values.iban,
                fullName: values.fullName,
                bankCode: values.bankCode,
            };
            setShowEnterAmt(true);
        });
    }, []);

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
                                <Field name={'iban'} placeholder={'XXXX XXXX XXXX XXXX'} type={'number'}
                                       keyboardType={'numeric'} style={style.fieldStyle}
                                       label={t('beneficiaries.iban')} component={InputField}/>

                                <Field name={'fullName'} placeholder={t('beneficiaries.messages.1')} type={'text'}
                                       keyboardType={'default'}
                                       label={t('beneficiaries.fullName')} style={style.fieldStyle}
                                       component={InputField}/>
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
                                           label={t('beneficiaries.nickname')} style={style.fieldStyle}
                                           component={InputField}/>
                                }

                                {
                                    values.isSaved === 'true' ?
                                        <>
                                            <Button label={t('beneficiaries.saveAndSend')} action={withSend}
                                                    loading={isSubmitting} shape={'round'}
                                                    type={'primary'}
                                                    style={{width: '100%', marginTop: 30}}
                                                    disabled={isSubmitting}/>
                                            <Button label={t('beneficiaries.saveAndexit')} action={saveOnly}
                                                    loading={isSubmitting} shape={'round'}
                                                    type={'tertiary'}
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
                <Modal visible={showEnterAmt} transparent={true}>
                    <TransferProcess transferType={'toBeneficiary'}
                                     amount={null}
                                     sendTo={beneficiaryDetails.current}
                                     close={closeTxn}/>
                </Modal>
            }
        </>
    );
};
