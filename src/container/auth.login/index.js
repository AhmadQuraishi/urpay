// @flow
import * as React from 'react';
import {View, SafeAreaView, ScrollView} from 'react-native';
import {useDispatch} from "react-redux";
import style from './style';
import API from '../../API';
import {AppHeader} from "../../components/AppHeader";
import InputField from "../../components/inputFields/TextInputField";
import StandardButton from "../../components/buttons/Button";
import Text from "../../components/Text";
import {SetToast} from "../../redux.actions/setToast";
import SetUserDetails from "../../redux.actions/setUserDetails";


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

    const validateFormField = React.useCallback((name: string) => {
        if (name === 'mobile') {
            if (formData.current.mobile.length !== 8) {
                setIsFormValid({...isFormValid, mobile: false});
                return ('Please enter a valid mobile number');
            } else {
                setIsFormValid({...isFormValid, mobile: true});
                return null
            }
        } else {
            return null
        }

    }, [formData, isFormValid]);

    const onInputChange = React.useCallback((type: string, value) => {
        switch (type) {
            case 'mobile':
                formData.current.mobile = value;
                break;
        }
    }, [formData]);

    const onSubmit = React.useCallback(async () => {
        setSubmitting(true);
        try {
            const mobile = "05" + formData.current.mobile;
            const response = await API.API_Calls.GetWalletDts(mobile,null);
            console.log(response);
            dispatch(SetUserDetails(response));
            props.navigation.push('Otp',{type:'login',mobile:mobile})
            setSubmitting(false);
        } catch (e) {
            dispatch(SetToast(API.HandleErrorMessages(e), "warning"));
            setSubmitting(false);
            console.log(e);
        }
    }, [formData]);

    return (
        <>
            <AppHeader headerText={"LOGIN"} bgColor={'color_1'} leftIcon={{icon:'Back', action:goBack}}/>
            <ScrollView style={style.mainContainer} keyboardShouldPersistTaps='handled'>
                <InputField type={"text"} keyboardType={"phone-pad"} label={"Mobile"} name={"mobile"}
                            onFocusOut={validateFormField} disabled={submitting}
                            placeholder={"XXXX XXXX"} OnChange={onInputChange}/>

                <StandardButton label={'NEXT'} action={onSubmit} loading={submitting} shape={'round'} color={'primary'}
                                style={{width: '100%', marginTop: 50}}
                                disabled={isFormValid.mobile === false || submitting}/>
                <Text style={style.haveAccountText} onPress={navigateToSignup}>
                    You don't have an account? <Text style={style.loginText}>SIGN UP</Text>
                </Text>
            </ScrollView>
        </>
    );
};
