// @flow
import * as React from 'react';
import {View} from 'react-native';
import {AppHeader} from '../AppHeader';
import style from './style';
import {Util} from '../../util';
import InputField from '../inputFields/TextInputField';
import {Form} from '../Form';
import FormBody from '../FormBody';
import {Field} from 'formik';
import {SelectInput} from '../inputFields/SelectInput';
import {useTranslation} from 'react-i18next';
import Button from '../Button';
import type {UpdateKYCReqType} from '../../api/authentication.types';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useSelector} from 'react-redux';

type formFieldsType = UpdateKYCReqType & { consumerId: undefined }
type Props = {
    onSubmit: (values: formFieldsType)=>Promise<any>,
    onCancel: ()=>void,
}
const Pages_KYC = (props: Props): any => {
    const reduxState:ReducerTypes = useSelector(state=>state);
    const {t} = useTranslation();


    const onSubmit = React.useCallback(async (values, actions) => {
        await props.onSubmit(values);
        actions.setSubmitting(false);
    }, []);

    return (
        <View style={{flex: 1}}>
            <AppHeader
                headerText={t('KYC.KYC')}
                rightIcon={[
                    {
                        icon: t('KYC.cancel'), type: 'text', action: props.onCancel,
                    },
                ]}
            />
            <Form initialValues={{
                email: reduxState.UserDetails.email,
                basicIncomeSource: '',
                additionalIncomeSource: '',
                incomeRange: '',
                employer: '',
                jobCategory: reduxState.UserDetails.jobCategory,
                jobTitle: '',
            }} onSubmit={onSubmit}
                  validateSchema={Util.FormValidations.KYC}>
                {
                    ({handleSubmit, isSubmitting}) => (
                        <FormBody handleKeyboard={true}>
                            <Field name={'email'} label={t('KYC.email')} keyboardType={'email-address'}
                                   placeholder={'abc@domain.com'}
                                   component={InputField} style={style.inputContainer} disabled={isSubmitting}/>
                            <Field name={'basicIncomeSource'} label={t('KYC.basicIncomeSource')} component={SelectInput}
                                   options={Util.Constants.BASIC_INCOME_SOURCE} style={style.inputContainer}
                                   disabled={isSubmitting} placeholder={t('KYC.pleaseSelect')}/>
                            <Field name={'additionalIncomeSource'} label={t('KYC.additionalIncomeSource')}
                                   placeholder={t('KYC.pleaseEnter')} component={InputField}
                                   style={style.inputContainer}
                                   disabled={isSubmitting}/>
                            <Field name={'incomeRange'} label={t('KYC.incomeRange')} component={SelectInput}
                                   options={Util.Constants.INCOME_RANGE} style={style.inputContainer}
                                   disabled={isSubmitting} placeholder={t('KYC.pleaseSelect')}/>
                            <Field name={'employer'} label={t('KYC.employer')} component={InputField}
                                   disabled={isSubmitting} placeholder={t('KYC.pleaseEnter')}
                                   style={style.inputContainer}/>
                            <Field name={'jobCategory'} label={t('KYC.jobCategory')} component={SelectInput}
                                   disabled={isSubmitting} placeholder={t('KYC.pleaseSelect')}
                                   options={Util.Constants.JOB_CATEGORIES} style={style.inputContainer}/>
                            <Field name={'jobTitle'} label={t('KYC.jobTitle')}
                                   placeholder={t('KYC.pleaseEnter')} component={InputField}
                                   disabled={isSubmitting} style={style.inputContainer}/>

                            <Button
                                label={t('KYC.submit')}
                                type={'primary'}
                                action={handleSubmit}
                                loading={isSubmitting}
                                style={{width: '100%', marginTop: 30}}
                                disabled={isSubmitting}
                            />
                        </FormBody>
                    )
                }
            </Form>
        </View>
    );
};

export default Pages_KYC;
