// @flow
import * as React from 'react';
import {View} from 'react-native';
import {useDispatch} from "react-redux";
import {Field} from 'formik';
import style from './style';
import API from '../../api';
import {AppHeader} from "../../components/AppHeader";
import InputField from "../../components/inputFields/TextInputField";
import StandardButton from "../../components/Button";
import Text from "../../components/Text";
import {SetToast} from "../../redux.actions/setToast";
import SetUserDetails from "../../redux.actions/setUserDetails";
import {Form} from "../../components/Form";
import {Util} from "../../util";
import FormBody from "../../components/FormBody";
import {AppStyles} from "../../App.style";


type Props = {
    navigation: any,
    route: any,
};
export const Login = (props: Props) => {
    const dispatch = useDispatch();
    const formData = React.useRef({mobile: ""});
    const [isFormValid, setIsFormValid] = React.useState({mobile: false});
    const [submitting, setSubmitting] = React.useState(false);


    const goBack = React.useCallback(() => {
        props.navigation.goBack();
    }, []);

    const navigateToSignup = React.useCallback(() => {
        props.navigation.goBack();
    }, []);


    const onSubmit: * = async (values, actions) => {
        try {
            const mobile = "05" + values.mobile;
            props.navigation.push('Login_OTP', {mobile: mobile, id: values.id})
            return;
            const response = await API.API_Calls.Authentication.login(mobile, null);
            dispatch(SetUserDetails(response));
            props.navigation.push('Login_OTP', {mobile: mobile})
            setSubmitting(false);
        } catch (e) {
            dispatch(SetToast(API.HandleErrorMessages(e), "warning"));
            setSubmitting(false);
            console.log(e);
            actions.setSubmitting(false);
        }
    }

    return (
        <View style={{flex: 1, backgroundColor:AppStyles.body_bg_color_1}}>
            <AppHeader headerText={"Login"} bgColor={'color_1'} leftIcon={{icon: 'Back', action: goBack}}/>
            <Form initialValues={{mobile: '', id: ''}} onSubmit={onSubmit}
                  validateSchema={Util.FormValidations.login}>
                {
                    ({handleSubmit, isSubmitting}) => (
                        <FormBody>
                            <Field name={'mobile'} component={InputField} keyboardType={'phone-pad'}
                                   label={'Mobile'} placeholder={'XXXXXXXX'} style={{marginBottom: 20}}/>
                            <Field name={'id'} component={InputField}keyboardType={'default'}
                                   label={'ID'} placeholder={'Please enter'}/>

                            <StandardButton label={'Next'} action={handleSubmit} loading={isSubmitting}
                                            shape={'round'}
                                            type={'primary'}
                                            style={{width: '100%', marginTop: 50}}
                                            disabled={isSubmitting}/>
                            <Text size={4} weight={'regular'} style={style.haveAccountText} onPress={navigateToSignup}>
                                You don't have an account? <Text size={4} weight={'regular'} style={style.loginText}>SIGN UP</Text>
                            </Text>
                        </FormBody>
                    )
                }

            </Form>
        </View>
    );
};
