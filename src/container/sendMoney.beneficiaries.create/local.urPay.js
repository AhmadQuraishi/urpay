// @flow
import * as React from 'react';
import {Modal, View} from 'react-native';
import API from '../../api';
import FormBody from '../../components/FormBody';
import {Form} from '../../components/Form';
import {Beneficiaries_SendMoney_Context} from './index';
import {Field} from 'formik';
import InputField from '../../components/inputFields/TextInputField';
import Button from '../../components/Button';
import {useTranslation} from 'react-i18next';
import i18n from '../../i18next/i18n';
import {Util} from '../../util';
import {useDispatch} from 'react-redux';
import {SetToast} from '../../redux/redux.actions/setToast';
import {TransferProcess} from '../../components/TransferProcess';
import type {Beneficiaries_SendMoney_Context_Type} from './index';
import {useNavigation} from '@react-navigation/core';

type Props = {};
export const LocalTransfer_URPay = (props: Props) => {
    const navigation = useNavigation();
    const Beneficiaries_SendMoney_States: Beneficiaries_SendMoney_Context_Type = React.useContext(Beneficiaries_SendMoney_Context);
    const [showEnterAmt, setShowEnterAmt] = React.useState(false);
    const [initialValues, setInitialValues] = React.useState({mobile: ''});
    const userMobileNumber = React.useRef(null);
    const {t} = useTranslation();
    const dispatch = useDispatch();

    React.useEffect(() => {
        return (() => {
            userMobileNumber.current = null;
        });
    });

    const closeTxn = React.useCallback((isFinished) => {
        userMobileNumber.current = null;
        setShowEnterAmt(false);
        //check if the transaction finished
        if (isFinished) {
            //todo check why the field is not cleared
            navigation.reset({index: 0, routes: [{name: 'Dashboard'}]});
        }
    }, []);

    const onSubmit = React.useCallback((values: { mobile: string }) => {
        return new Promise(async (resolve, reject) => {
            userMobileNumber.current = `${Util.Constants.COUNTRY_CODE}${values.mobile.substring(1)}`;
            try {
                //check if the user has URPay account
                const response = await API.API_Calls.ConsumerMng.getConsumerProfileDisplayDetails({mobile: userMobileNumber.current});
                if (response.withError) {
                    dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                    reject();
                    return;
                } else {
                    setShowEnterAmt(true);
                    resolve();
                }
            } catch (e) {
                reject();
                //todo handle not found user or in-active
                if (true) {
                    Util.Functions.Alert(t('transfer.notUrPayCustomer'), t('transfer.messages.3'), '34', t('transfer.yes'), t('transfer.no'), (x, isSuccess) => {
                        if (isSuccess) {
                            setShowEnterAmt(true);
                        }
                    });
                } else {
                    dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
                }
            }
        });
    }, []);

    if (Beneficiaries_SendMoney_States.selectedTransferType !== 0 || Beneficiaries_SendMoney_States.selectedLocalTransferType !== 0) {
        return null;
    }

    return (
        <>
            <View style={{flex: 1}}>
                <Form enableReinitialize={true} initialValues={initialValues}
                      validateSchema={Util.FormValidations.localURPay} onSubmit={onSubmit}>
                    {
                        ({handleSubmit, isSubmitting}) => (
                            <FormBody handleKeyboard={true} backgroundColor={'transparent'}>
                                <Field name={'mobile'} placeholder={'05XXXXXX'} type={'number'}
                                       keyboardType={'phone-pad'}
                                       label={t('general.mobile')} component={InputField}/>
                                <Button label={t('beneficiaries.next')} action={handleSubmit}
                                        loading={isSubmitting} shape={'round'}
                                        type={'primary'}
                                        style={{width: '100%', marginTop: 50}}
                                        disabled={isSubmitting}/>
                            </FormBody>
                        )
                    }
                </Form>

            </View>
            {
                showEnterAmt &&
                <TransferProcess transferType={'toMobile'}
                                 amount={null}
                                 sendTo={userMobileNumber.current}
                                 close={closeTxn}/>
            }
        </>
    );
};
