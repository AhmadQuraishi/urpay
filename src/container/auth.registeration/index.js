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


    const validateFormField = React.useCallback((name: string) => {
        if (name === 'mobile') {
            if (formData.current.mobile.length !== 8) {
                setIsFormValid({...isFormValid, mobile: false});
                return ('Please enter a valid mobile number');
            } else {
                setIsFormValid({...isFormValid, mobile: true});
                return null
            }
        } else if (name === 'id') {
            //todo checksum for the id
            const startChar = formData.current.id.substring(0, 1);
            if (startChar !== "1" && startChar !== "2") {
                setIsFormValid({...isFormValid, id: false});
                return ('Please enter a valid ID');
            } else if ((startChar !== "1" || startChar !== "2") && formData.current.id.length !== 10) {
                setIsFormValid({...isFormValid, id: false});
                return ('Please enter a valid ID');
            } else {
                setIsFormValid({...isFormValid, id: true});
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
            case 'id':
                formData.current.id = value;
        }
    }, [formData]);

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
        <>
            <AppHeader headerText={"Get Started"} bgColor={'color_1'}
                       rightIcon={[{icon: 'Cancel', type: 'text', action: goBack}]}/>
            <ScrollView style={style.mainContainer} keyboardShouldPersistTaps='handled'>
                <InputField type={"text"} keyboardType={"phone-pad"} label={"Mobile"} name={"mobile"}
                            onFocusOut={validateFormField} disabled={submitting}
                            placeholder={"XXXX XXXX"} OnChange={onInputChange}/>

                <InputField type={"text"} keyboardType={"numeric"} label={"National ID/Iqama ID"} name={"id"}
                            placeholder={"Enter 10 digits"} style={{marginTop: 20}} disabled={submitting}
                            OnChange={onInputChange} onFocusOut={validateFormField}/>
                <StandardButton label={'NEXT'} action={onSubmit} loading={submitting} shape={'round'} color={'primary'}
                                style={{width: '100%', marginTop: 50}}
                                disabled={isFormValid.mobile === false || isFormValid.id === false || submitting}/>
                <Text style={style.haveAccountText} onPress={navigateToLogin}>
                    Already have an account? <Text style={style.loginText}>SIGN IN</Text>
                </Text>
            </ScrollView>
        </>
    );
};
