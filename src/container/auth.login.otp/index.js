// @flow
import * as React from "react";
import { View } from "react-native";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import API from "../../api";
import OTP from "../../components/OTP";
import { Loader } from "../../components/Loader";
import { SetToast } from "../../redux/redux.actions/setToast";
import type { ReducerTypes } from "../../redux/redux.reducers";
import { SetLoginProcessDataAction } from "../../redux/redux.actions/loginProcessActions";
import { Util } from "../../util";


type Props = {
  navigation: any,
  route: any,
};
export const Login_OTP = (props: Props): any => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const reduxState: ReducerTypes = useSelector(state => state);
  const [forceResend, setForceResend] = React.useState(false);

  const [submitting, setSubmitting] = React.useState(false);
  const customerMobile = reduxState.LoginProcessStatues.mobile;
  const lastFourDigit = customerMobile.substr(customerMobile.length - 4);

  const onSubmit = React.useCallback((OTP: string) => {
    return new Promise(async (resolve, reject) => {
      try {
        setSubmitting(true);
        //call OTP API
        const response = await API.API_Calls.Authentication.validateOTP({
          purpose: Util.Constants.OTP_GENERATION_PURPOSE.CONSUMER_LOGIN,
          mobileNumber: reduxState.LoginProcessStatues.mobile,
          otp: OTP,
          otpRef: reduxState.LoginProcessStatues.otpRef,
          otpToken: reduxState.LoginProcessStatues.otpToken,
        });
        if (response.withError === true) {
          if (response.errorCode === "E430057") {
            setForceResend(true);
            dispatch(SetToast(t("authentication.messages.16"), "success"));
          } else {
            dispatch(SetToast(API.getErrorMessage(response.errorCode), "danger"));
          }
        } else {
          //set OTP in reducer
          API.setHeaderData({ otpToken: response.body.otpToken });
          dispatch(SetLoginProcessDataAction({ otp: OTP }));
          props.navigation.navigate("Login_Passcode");
        }
        setSubmitting(false);
        resolve();
      } catch (e) {

        setSubmitting(false);
        console.log(e);
        if (e.errorCode === "E430057") {
          setForceResend(true);
          dispatch(SetToast(t("authentication.messages.16"), "success"));
        } else {
          dispatch(SetToast(API.getErrorMessage(e.errorCode, e), "danger"));
        }
        reject();
      }
    });
  }, []);

  const resendAction = async () => {
    try {
      console.log("as expected");
      const response = await API.API_Calls.Authentication.resendOTP({
        otpRef: reduxState.LoginProcessStatues.otpRef,
        mobileNumber: reduxState.LoginProcessStatues.mobile,
        purpose: Util.Constants.OTP_GENERATION_PURPOSE.CONSUMER_LOGIN,
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), "danger"));

      } else {

        dispatch(SetToast(t("authentication.messages.16"), "success"));
      }
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode), "danger"));
    }
  };

  const goBack = () => {
    props.navigation.goBack();
  };
  return (
    <View style={{ flex: 1 }}>
      <OTP setForceResend={setForceResend} forceResend={forceResend} navigation={props.navigation}
           title={t("authentication.verificationCode")}
           message={t("authentication.messages.3") + " 05XXXX" +lastFourDigit} close={goBack} onSubmit={onSubmit}
           route={props.route} resendAction={resendAction} />
      <Loader visible={submitting} />
    </View>
  );
};
