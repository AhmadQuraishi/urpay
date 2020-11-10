// @flow
import * as React from 'react';
import {View} from 'react-native';
import {useDispatch} from "react-redux";
import {useTranslation} from "react-i18next";
import {Field} from 'formik';
import style from './style';
import API from '../../api';
import {AppHeader} from "../../components/AppHeader";
import InputField from "../../components/inputFields/TextInputField";
import StandardButton from "../../components/Button";
import Text from "../../components/Text";
import {ClearToast, SetToast} from "../../redux/redux.actions/setToast";
import {Form} from "../../components/Form";
import {Util} from "../../util";
import FormBody from "../../components/FormBody";
import {AppStyles} from "../../App.style";
import type {APIResponseType, ConsumerPreLoginResType, GenerateOTPResType} from "../../api/_types";
import {SetLoginProcessDataAction} from "../../redux/redux.actions/loginProcessActions";


type Props = {
    navigation: any,
    route: any,
};
export const Login = (props: Props): any => {
    const {t} = useTranslation();
    const dispatch = useDispatch();


    React.useEffect(() => {
        return (() => {
            dispatch(ClearToast());
        })
    }, []);

    const goBack = React.useCallback(() => {
        props.navigation.goBack();
    }, []);

    const navigateToSignup = React.useCallback(() => {
        props.navigation.goBack();
    }, []);


    const onSubmit: any = async (values: { mobile: string, id: string }, actions) => {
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
            } else if (result.body.isRegistered === false) {
                dispatch(SetToast(t('authentication.messages.2'), 'warning'));
                actions.setSubmitting(false);
                return;
            }
        } catch (e) {
            dispatch(SetToast(API.getErrorMessage(e.errorCode, e), "warning"));
            actions.setSubmitting(false);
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
                props.navigation.push('Login_OTP');
            }
        } catch (e) {
            dispatch(SetToast(API.getErrorMessage(e.errorCode, e), "warning"));
            actions.setSubmitting(false);
            return;
        }
    }

    return (
        <View style={{flex: 1, backgroundColor: AppStyles.body_bg_color_4}}>
            <AppHeader headerText={t('authentication.login')} bgColor={'color_1'}
                       leftIcon={{icon: 'Back', action: goBack}}/>
            <Form initialValues={{mobile: '', id: ''}} onSubmit={onSubmit}
                  validateSchema={Util.FormValidations.login}>
                {
                    ({handleSubmit, isSubmitting}) => (
                        <FormBody>
                            <Field name={'mobile'} component={InputField} keyboardType={'phone-pad'}
                                   label={t('general.mobile')} placeholder={'XXXXXXXX'} style={{marginBottom: 20}}/>
                            <Field name={'id'} component={InputField} keyboardType={'default'}
                                   label={t('general.id')} placeholder={t('general.messages.1')}/>

                            <StandardButton label={'Next'} action={handleSubmit} loading={isSubmitting}
                                            shape={'round'}
                                            type={'primary'}
                                            style={{width: '100%', marginTop: 50}}
                                            disabled={isSubmitting}/>
                            <Text size={4} weight={'regular'} style={style.haveAccountText} onPress={navigateToSignup}>
                                {t('authentication.messages.1')}
                                <Text size={4} weight={'regular'} style={style.loginText}>
                                    {t('authentication.signUp')}
                                </Text>
                            </Text>
                        </FormBody>
                    )
                }

            </Form>
        </View>
    );
};
