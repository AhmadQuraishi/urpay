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
import {SetToast} from "../../redux.actions/setToast";
import {Form} from "../../components/Form";
import FormBody from "../../components/FormBody";
import {Util} from "../../util";
import {AppStyles} from "../../App.style";


type Props = {
    navigation: any,
    route: any,
};
export const Registration = (props: Props) => {
    const dispatch = useDispatch();
    const formData = React.useRef({mobile: "", id: ""});
    const [isFormValid, setIsFormValid] = React.useState({mobile: false, id: false});
    const [submitting, setSubmitting] = React.useState(false);


    const goBack = React.useCallback(() => {
        props.navigation.navigate('Tour');
    }, []);

    const navigateToLogin = React.useCallback(() => {
        props.navigation.push("Login");
    }, []);


    const onSubmit = React.useCallback(async () => {
        setSubmitting(true);
        try {
            const mobile = "05" + formData.current.mobile;
            await API.API_Calls.GetWalletDts(mobile);
            dispatch(SetToast('Mobile number is already used', "warning"));
            setSubmitting(false);
        } catch (e) {
            console.log(e);
            //if there is an error that means the user is not registered with mobile number.
            //we have to check the user id
            try {
                const id = formData.current.id;
                await API.API_Calls.GetWalletDts(null, id);
                dispatch(SetToast('Enter ID is already used in another wallet', "warning"));
                setSubmitting(false);
            } catch (e) {
                if (e === "E430018") {
                    const mobile = "05" + formData.current.mobile;
                    const id = formData.current.id;
                    //if there is an error that means the user is not registered with user id
                    setSubmitting(false);
                    props.navigation.push('Otp', {mobile: mobile, id: id});
                } else {
                    dispatch(SetToast('Something Wrong', "danger"));
                    setSubmitting(false);
                }
            }
        }
    }, [formData]);

    return (
        <View style={{flex: 1, backgroundColor: AppStyles.body_bg_color_1}}>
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
