// @flow
import React from "react"
import {View} from "react-native"

import  TextInputField from "../../components/inputFields/TextInputField"
import {AppHeader} from "../../components/AppHeader"
import FormBody from "../../components/FormBody"
import  {Form} from "../../components/Form"
import {Util} from "../../util";
import StandardButton from "../../components/Button";
import {ClearToast, SetToast} from "../../redux/redux.actions/setToast";
import Text from "../../components/Text";
import API from "../../api";
import {SetLoginProcessDataAction} from "../../redux/redux.actions/loginProcessActions";
import {style} from "./style"
import {useTranslation} from "react-i18next";
import {useDispatch, useSelector} from "react-redux";
import type {ReducerTypes} from "../../redux/redux.reducers";
import {Field} from 'formik';
import InputField from "../../components/inputFields/TextInputField";
import { LOGIN_STATUS } from "../../redux/redux.actions/setLoginStatus";

type Props = {
    navigation: any,
    route: any,

}
const  ForgetPassword=( props: Props)=>{
    const {t}  =useTranslation()
    const reduxState: ReducerTypes = useSelector(state => state);
    const dispatch = useDispatch();

    const mapDateOfBirthLabel=React.useCallback((date)=>{
        if(reduxState.LoginProcessStatues.requiredFields.includes("DATE_OF_BIRTH")){
            return "Date Of Birth"
        }
        if(reduxState.LoginProcessStatues.requiredFields.includes("DATE_OF_BIRTH_HIJRI")){
            return "Id Expiry Date In Hijri"}
        return "Date Of Birth In Hijri"

    },[])
    const mapExpiryDateLabel =React.useCallback(()=>{
        if(reduxState.LoginProcessStatues.requiredFields.includes("ID_EXPIRY_DATE")){
            return "ID Expiry Date"
        }
        if(reduxState.LoginProcessStatues.requiredFields.includes("ID_EXPIRY_DATE_HIJRI")){
            return "Id Expiry Date In Hijri"}
        return "Id Expiry Date"

    },[])

    const mapFieldsToSubmit  =React.useCallback((values)=>{
       let returnedValues = {}

        reduxState.LoginProcessStatues.requiredFields.forEach(element=>{
            if(Util.Constants.FORGET_PASSWORD_FIELDS.BIRTHDAY_FIELDS.includes(element)){
                returnedValues[element]=DateFormatting(values.dateOfBirth)
            }
        })

        reduxState.LoginProcessStatues.requiredFields.forEach(element=>{
            if(Util.Constants.FORGET_PASSWORD_FIELDS.ID_FIELDS.includes(element)){
                returnedValues[element]=DateFormatting(values.expiryDate)
            }
        })
        return returnedValues

    },[])


    const DateFormatting =React.useCallback((value)=>{
        const year = value.substring(6);
        const month = value.substring(3, 5);
        const day = value.substring(0, 2);

          return`${year}-${month}-${day}`;

    },[])
    const onSubmit: any = async (values: { expiryDate: string,dateOfBirth:string }, actions) => {
        //get mobile number and concatenate with '05';
        let newValues =mapFieldsToSubmit(values)

        //check if the user is registered
        try {
            //check if the user is registered in
            const result = await API.API_Calls.Authentication.passwordResetAuthorization({
                mobileNumber: reduxState.LoginProcessStatues.mobile,
                  poiNumber: reduxState.LoginProcessStatues.poiNumber,
                  validationFields: newValues
            });
            //check if there is an error
            if(result.withError === true){
                dispatch(SetToast(API.getErrorMessage(result.errorCode), 'danger'));
                actions.setSubmitting(false);
                return;
            }
            else if (result.body.status === "Denied") {
                dispatch(SetToast(t('API ERROR'), 'warning'));
                actions.setSubmitting(false);
                return;
            }

            API.setHeaderData({otpToken: result.body.OTPToken});
        } catch (e) {
            dispatch(SetToast(API.getErrorMessage(e.errorCode, e), "warning"));
            actions.setSubmitting(false);
            return
        }

        //send the OTP
        try {

            if(reduxState.UserDetails.kycStatus==="validate"){
                console.log("start generating otp ")
                const response = await API.API_Calls.Authentication.generateOTP({
                    mobileNumber:  reduxState.LoginProcessStatues.mobile,
                    purpose: reduxState.LoginProcessStatues.otpPurpose,
                });


                if (response.withError === true) {
                    dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                    actions.setSubmitting(false);
                    return;
                } else {
                    actions.setSubmitting(false);

                    //set data in reducer

                   return props.navigation.push('ForgotPasscode_Passcode');
                }}
            else{
             return   props.navigation.push('ForgotPasscode_Passcode');
            }

        } catch (e) {
            dispatch(SetToast(API.getErrorMessage(e.errorCode, e), "warning"));
            actions.setSubmitting(false);
            return;
        }
    }


    const expiryDateFormatter = (value, prevValue) => {
        const removedFormatValue = value.trim().replace(/\//g, '');
        // validate date format
        const checkNumber = new RegExp('^[0-9]*$', 'g');
        const isValidNumber = checkNumber.test(removedFormatValue);

        if (isValidNumber === false) {
            return false;
        }

        if (removedFormatValue.length > 4) {
            return `${removedFormatValue.substring(0, 2)}/${removedFormatValue.substring(2, 4)}/${removedFormatValue.substring(4)}`;
        } else if (removedFormatValue.length > 2) {
            return `${removedFormatValue.substring(0, 2)}/${removedFormatValue.substring(2)}`;
        } else {
            return `${removedFormatValue.substring(0)}`;
        }
    };
    const close = () => {
        //if the user clicks on back we will redirect to login page
        if(reduxState.LoginStatus===LOGIN_STATUS.DEVICE_LOGGED_IN){
          return  props.navigation.navigate('LoginWithCamera')
        }
        return props.navigation.navigate('Registration');
    };

    return(  <View style={{flex: 1}}>
            <AppHeader headerText={"Reset Passcode"} bgColor={'color_1'}
                       leftIcon={{icon: 'Back', action: close}}/>
            <Form initialValues={{expiryDate: '', dateOfBirth:""}} onSubmit={onSubmit}
                  validateSchema={Util.FormValidations.expiryDateForgotPasscode}>
                {
                    ({handleSubmit, isSubmitting}) => (
                        <FormBody>
                            <Field
                              component={InputField} name={'expiryDate'}  keyboardType={"numeric"}
                              fieldFormatter={expiryDateFormatter} type={'number'} maxLength={10}
                                   label={mapExpiryDateLabel()} placeholder={'DD/MM/YYYY'} style={{marginBottom: 20}}/>
                            <Field component={InputField} name={'dateOfBirth'}  keyboardType={"numeric"}
                                   label={mapDateOfBirthLabel()} placeholder={'DD/MM/YYYY'} maxLength={10}
                                   fieldFormatter={expiryDateFormatter} type={'number'}
                                   style={{marginBottom: 20}}/>
                            <StandardButton label={'Next'} action={handleSubmit} loading={isSubmitting}
                                            shape={'round'}
                                            type={'primary'}
                                            style={{width: '100%', marginTop: 50}}
                                            disabled={isSubmitting}/>
                        </FormBody>
                    )
                }

            </Form>
        </View>
    );
};
export default ForgetPassword



