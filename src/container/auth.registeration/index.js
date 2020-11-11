// @flow
import * as React from 'react';
import {ScrollView, View} from 'react-native';
import {useDispatch} from "react-redux";
import {Field} from "formik";
import style from './style';
import i18n from '../../i18next/i18n';
import API from '../../api';
import {AppHeader} from "../../components/AppHeader";
import InputField from "../../components/inputFields/TextInputField";
import Button from "../../components/Button";
import Text from "../../components/Text";
import {SetToast} from "../../redux/redux.actions/setToast";
import {Form} from "../../components/Form";
import FormBody from "../../components/FormBody";
import {Util} from "../../util";
import {AppStyles} from "../../App.style";
import type {APIResponseType, ConsumerPreLoginResType, GenerateOTPResType} from "../../api/_types";
import {SetLoginProcessDataAction} from "../../redux/redux.actions/loginProcessActions";
import {useTranslation} from "react-i18next";


type Props = {
    navigation: any,
    route: any,
};
export const Registration = (props: Props) => {
    const dispatch = useDispatch();
    const {t} = useTranslation();

    const goBack = React.useCallback(() => {
        props.navigation.navigate('Tour');
    }, []);

    const navigateToLogin = React.useCallback(() => {
        props.navigation.push("Login");
    }, []);


    /**
     * handle form submit
     * @type {function(*, *): Promise<undefined>}
     */
    const onSubmit = React.useCallback(async (values, actions) => {
        //get mobile number and concatenate with '05';
        const mobile = Util.Constants.COUNTRY_CODE + values.mobile;

        //check if the user is registered
        try {
            //check if the user is registered in
            const result: { body: ConsumerPreLoginResType } & APIResponseType = await API.API_Calls.Authentication.preLogin({
                mobile: mobile,
                poiNum: values.id
            });

            //check if there is an error
            if (result.withError === true) {
                dispatch(SetToast(API.getErrorMessage(result.errorCode), 'danger'));
                actions.setSubmitting(false);
                return;
            } else if (result.body.isRegistered === true) {
                dispatch(SetToast(t('authentication.messages.5'), 'warning'));
                actions.setSubmitting(false);
                return;
            }
        } catch (e) {
            dispatch(SetToast(API.getErrorMessage(e.errorCode, e), "warning"));
            actions.setSubmitting(false);
            return;
        }

        //send the OTP
        try {
            const response: { body: GenerateOTPResType } & APIResponseType = await API.API_Calls.Authentication.generateOTP({
                mobileNumber: mobile,
                purpose: 'Testing'
            });

            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                actions.setSubmitting(false);
                return;
            } else {
                actions.setSubmitting(false);

                //set data in reducer
                dispatch(SetLoginProcessDataAction({
                    mobile: mobile,
                    poiNumber: values.id,
                    otpRef: response.body.OTPReference
                }))
                props.navigation.push('Registration_OTP');
            }
        } catch (e) {
            dispatch(SetToast(API.getErrorMessage(e.errorCode, e), "warning"));
            actions.setSubmitting(false);
        }
    }, []);

    return (
        <View style={{flex: 1, backgroundColor: AppStyles.body_bg_color_4}}>
            <AppHeader headerText={"Get Started"} bgColor={'color_1'}
                       rightIcon={[{icon: 'Cancel', type: 'text', action: goBack}]}/>
            <>
                <Form initialValues={{mobile: '', id: ''}} onSubmit={onSubmit}
                      validateSchema={Util.FormValidations.registration}>
                    {
                        ({handleSubmit, isSubmitting}) => (
                            <FormBody>
                                <Field name={'mobile'} component={InputField} keyboardType={'phone-pad'}
                                       label={i18n.t('authentication.mobile')} placeholder={'XXXXXXXX'}
                                       style={{marginBottom: 20}}/>
                                <Field name={'id'} component={InputField} keyboardType={'numeric'}
                                       label={i18n.t('authentication.id')} placeholder={i18n.t('general.messages.1')}
                                       style={{marginBottom: 20}}/>
                                <Button label={i18n.t('authentication.next')} action={handleSubmit}
                                        loading={isSubmitting} shape={'round'}
                                        type={'primary'}
                                        style={{width: '100%', marginTop: 50}}
                                        disabled={isSubmitting}/>
                                <Text size={4} weight={'regular'} style={style.haveAccountText}
                                      onPress={navigateToLogin}>
                                    Already have an account? <Text size={4} weight={'regular'} style={style.loginText}>SIGN
                                    IN</Text>
                                </Text>
                            </FormBody>
                        )
                    }
                </Form>
            </>

        </View>
    );
};
