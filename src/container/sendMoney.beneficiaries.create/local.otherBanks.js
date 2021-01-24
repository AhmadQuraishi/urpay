// @flow
import * as React from 'react';
import {Modal, View} from 'react-native';
import style from './style';
import API from '../../api';
import FormBody from "../../components/FormBody";
import {Form} from "../../components/Form";
import {Beneficiaries_SendMoney_Context} from "./index";
import {Field} from "formik";
import InputField from "../../components/inputFields/TextInputField";
import Button from "../../components/Button";
import {useTranslation} from "react-i18next";
import {Util} from "../../util";
import {useDispatch} from "react-redux";
import {SetToast} from "../../redux/redux.actions/setToast";
import {TransferProcess} from "../../components/TransferProcess";
import type {Beneficiaries_SendMoney_Context_Type} from "./index";
import {SelectInput} from "../../components/inputFields/SelectInput";

type Props = {};
export const LocalTransfer_OtherBanks = (props: Props) => {
    const Beneficiaries_SendMoney_States: Beneficiaries_SendMoney_Context_Type = React.useContext(Beneficiaries_SendMoney_Context);
    const [showEnterAmt, setShowEnterAmt] = React.useState(false);
    const [initialValues, setInitialValues] = React.useState({iban: "", fullName: "", relationShip: ""});
    const userMobileNumber = React.useRef(null);
    const {t} = useTranslation();
    const dispatch = useDispatch();

    React.useEffect(() => {
        return (() => {
            userMobileNumber.current = null;
        })
    })

    const closeTxn = React.useCallback((isFinished) => {
        userMobileNumber.current = null;
        setShowEnterAmt(false);
        //check if the transaction finished
        if (isFinished) {
            //todo check why the field is not cleared
            props.navigation.reset({index: 0, routes: [{name: 'Dashboard'}]});
        }
    }, []);

    const onSubmit = React.useCallback((values: { mobile: string }) => {
        return new Promise(async (resolve, reject) => {
            userMobileNumber.current = `${Util.Constants.COUNTRY_CODE}${values.mobile}`;
            try {
                //check if the user has URPay account
                const response = await API.API_Calls.ConsumerMng.getConsumerProfileDisplayDetails({mobile: userMobileNumber.current});
                if (response.withError) {
                    dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                    reject()
                    return;
                } else {
                    setShowEnterAmt(true);
                    resolve();
                }
            } catch (e) {
                dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
            }
        })
    }, []);

    if (Beneficiaries_SendMoney_States.selectedTransferType !== 0 || Beneficiaries_SendMoney_States.selectedLocalTransferType !== 1) {
        return null
    }

    return (
        <>
            <Form enableReinitialize={true} initialValues={initialValues}
                  validateSchema={Util.FormValidations.localURPay} onSubmit={onSubmit}>
                {
                    ({handleSubmit, isSubmitting}) => (
                        <FormBody handleKeyboard={true} backgroundColor={'transparent'}>
                            <Field name={'iban'} placeholder={'XXXX XXXX XXXX XXXX'} type={'number'}
                                   keyboardType={'numeric'} style={style.fieldStyle}
                                   label={'IBAN'} component={InputField}/>

                            <Field name={'fullName'} placeholder={t('beneficiaries.messages.1')} type={'text'}
                                   keyboardType={'default'}
                                   label={t('beneficiaries.fullName')} style={style.fieldStyle} component={InputField}/>

                            <Field name={'relationShip'} placeholder={t('general.messages.1')} type={'text'}
                                   keyboardType={'default'}
                                   label={t('beneficiaries.relationsShip')} style={style.fieldStyle}
                                   component={SelectInput}
                                   options={[{label: 'dddd', value: 2}, {label: 'Testing', value: 1}]}/>

                            <Button label={t('beneficiaries.next')} action={handleSubmit}
                                    loading={isSubmitting} shape={'round'}
                                    type={'primary'}
                                    style={{width: '100%', marginTop: 50}}
                                    disabled={isSubmitting}/>
                        </FormBody>
                    )
                }
            </Form>
            {
                showEnterAmt &&
                <Modal visible={showEnterAmt} transparent={true}>
                    <TransferProcess transferType={'toMobile'}
                                     amount={null}
                                     sendTo={userMobileNumber.current}
                                     close={closeTxn}/>
                </Modal>
            }
        </>
    );
};
