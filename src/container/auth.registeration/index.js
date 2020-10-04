// @flow
import * as React from 'react';
import {View, SafeAreaView} from 'react-native';
import style from './style';
import {AppHeader} from "../../components/AppHeader";
import InputField from "../../components/inputFields/TextInputField";
import StandardButton from "../../components/buttons/Button";
import Text from "../../components/Text";


type Props = {
    navigation:any,
    route:any,
};
export const Registration = (props: Props) => {
    const formData = React.useRef({email: null, id: null});


    const goBack = React.useCallback(() => {
        props.navigation.goBack();
    }, []);

    const onInputChange = React.useCallback((type: string, value) => {
        console.log(type, value);
        switch (type) {
            case 'mobile':
                formData.current.email = value;
                break;
            case 'id':
                formData.current.id = value;
        }
    }, [formData]);

    const onSubmit = React.useCallback(async() => {
        try{
            console.log(formData.current);
            props.navigation.push("Otp",{mobileNumber:"0505234424"});
            // check if the usr is available.

            // send OTP if the user is not available

            // navigate to otp page
        }catch (e){
            console.log(e);
        }

    }, [formData]);
    return (
        <>
            <AppHeader headerText={"Get Started"} bgColor={'color_1'} rightIcon={[{icon: 'Cancel', type: 'text', action: goBack}]}/>
            <View style={style.mainContainer}>
                <InputField type={"text"} keyboardType={"phone-pad"} label={"Mobile"} name={"mobile"}
                            placeholder={"XXXX XXXX"} OnChange={onInputChange}/>
                <InputField type={"text"} keyboardType={"numeric"} label={"National ID/Iqama ID"} name={"id"}
                            placeholder={"Enter 10 digits"} style={{marginTop: 20}}
                            OnChange={onInputChange}/>
                <StandardButton label={'NEXT'} action={onSubmit} shape={'round'} color={'primary'}
                                style={{width: '100%', marginTop: 50}}/>
                <Text style={style.haveAccountText}>
                    Already have an account? <Text style={style.loginText}>SIGN IN</Text>
                </Text>
            </View>
        </>
    );
};
