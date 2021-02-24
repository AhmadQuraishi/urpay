import * as React from "react";
import { View } from "react-native";
import Passcode from "../../components/Passcode";
import { Loader } from "../../components/Loader";
import API from "../../api";
import { SetToast } from "../../redux/redux.actions/setToast";
import { SetLoginProcessDataAction } from "../../redux/redux.actions/loginProcessActions";
import { Util } from "../../util";
import { useTranslation } from "react-i18next";
import type { ReducerTypes } from "../../redux/redux.reducers";
import { useDispatch, useSelector } from "react-redux";
import { PrivateRoutes, PublicRoutes } from "../../routes/RoutesList";
import OTP from "../../components/OTP";


export const Change_PinCode = (props: Props) => {
  const { t, i18n } = useTranslation();
  const reduxState: ReducerTypes = useSelector(state => state);
  const dispatch = useDispatch();
  const [submitting, setSubmitting] = React.useState(false);


  const generateOTP = async () => {
    try {
      const response = await API.API_Calls.Authentication.generateOTP({
        mobileNumber: reduxState.UserDetails.mobile,
        purpose: Util.Constants.OTP_GENERATION_PURPOSE.CREATE_BENEFICIARY,
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), "danger"));
      }
      otpRef.current = response.body.OTPReference;
      API.setHeaderData({ otpToken: response.body.OTPToken });
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), "danger"));
    }
  };

  const resendOTP = async () => {
    try {
      setSubmitting(true);
      const response = await API.API_Calls.Authentication.resendOTP({
        mobileNumber: reduxState.UserDetails.mobile,
        purpose: Util.Constants.OTP_GENERATION_PURPOSE.CREATE_BENEFICIARY,
        otpRef: otpRef.current,
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), "danger"));
      }
      API.setHeaderData({ otpToken: response.body.OTPToken });
      dispatch(SetToast("OTP has been resent successfully", "success"));
      setSubmitting(false);
    } catch (e) {
      setSubmitting(false);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), "danger"));
    }
  };

  const onSubmit = async (otp: string) => {
    try {
      setSubmitting(true);
      const response = await API.API_Calls.Authentication.validateOTP({
        otp: otp,
        otpRef: otpRef.current,
        mobileNumber: reduxState.UserDetails.mobile,
        purpose: Util.Constants.OTP_GENERATION_PURPOSE.CREATE_BENEFICIARY,
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), "danger"));
        setSubmitting(false);
        return;
      }
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), "danger"));
      setSubmitting(false);
      return;
    }

    try {
      const reqData = props.route.params.data;
      const response = await API.API_Calls.Beneficiaries.createBeneficiary({
        accountHolderName: reqData.fullName,
        bankId: reqData.bankCode,
        iban: reqData.iban,
        nickName: reqData.nickName,
        relationship: reqData.relationship,
        type: reqData.type,
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), "danger"));
        setSubmitting(false);
      }
      setSubmitting(false);
      props.navigation.push(PrivateRoutes.DASHBOARD.SEND_MONEY_ADD_BENEFICIARY_CONFIRM_SUCCESS, {
        id: response.body.id,
        data: props.route.params.data,
      });
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), "danger"));
    }
  };
  const close = () => {
    //if the user clicks on back we will redirect to Cards page
    props.navigation.push("Cards");
  };


  return (
    <View style={{ flex: 1 }}>
      {/*<Passcode submitting={false} navigation={props.navigation} close={close}*/}
      {/*          message={t('authentication.messages.4')} onSubmit={onSubmit}*/}
      {/*          route={props.route}*/}
      {/*          forgotPasswordVisable={true}*/}
      {/*          forgotPasswordAction={onForgotPassword}*/}
      {/*          title={t('authentication.passcode')} />*/}

      <OTP close={close} onSubmit={onSubmit} resendAction={resendOTP} submitting={submitting} />

      <Loader visible={submitting} />
    </View>
  );
};
