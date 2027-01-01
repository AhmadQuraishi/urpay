// @flow

import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';

import OTP from '../../components/OTP';
import {PrivateRoutes} from '../../routes/RoutesList';
import type {BeneficiaryDataTobeSharedType} from '../sendMoney.beneficiaries.create/local.otherBanks';

import API from 'urpay/api';
import {Util} from 'urpay/utils';
import {SetToast} from 'urpay/redux/redux.actions';
import {getUserMobile} from 'urpay/redux/redux.selectors';

type Props = {
  route: {
    params: {
      id: string,
      otpRef: string,
      data: BeneficiaryDataTobeSharedType,
    },
  },
};
export const CreateBeneficiary_OTP = (props: Props): * => {
  const {t} = useTranslation();
  const [submitting, setSubmitting] = React.useState(false);
  const [forceResend, setForceResend] = React.useState(false);

  const userMobile = useSelector(getUserMobile);

  const dispatch = useDispatch();
  const otpRef = React.useRef(props.route.params.otpRef);
  const otpSendCounter = React.useRef(1);

  React.useEffect(() => {}, []);

  const goBack = () => {
    props.navigation.goBack();
  };

  const resendOTP = async () => {
    try {
      setSubmitting(true);
      const response = await API.API_Calls.Authentication.resendOTP({
        mobileNumber: userMobile,
        purpose: Util.Constants.OTP_GENERATION_PURPOSE.CREATE_BENEFICIARY,
        otpRef: otpRef.current,
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      }
      API.setHeaderData({otpToken: response.body.OTPToken});
      dispatch(SetToast('OTP has been resent successfully', 'success'));
      setSubmitting(false);
    } catch (e) {
      setSubmitting(false);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };

  const onSubmit = async (otp: string) => {
    try {
      setSubmitting(true);
      const response = await API.API_Calls.Authentication.validateOTP({
        otp: otp,
        otpRef: otpRef.current,
        mobileNumber: userMobile,
        purpose: Util.Constants.OTP_GENERATION_PURPOSE.CREATE_BENEFICIARY,
      });
      if (response.withError === true) {
        if (response.errorCode === 'E430057') {
          setForceResend(true);
          dispatch(SetToast(t('authentication.messages.16'), 'success'));
        } else {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        }
        setSubmitting(false);
        return Promise.reject();
      }
      API.setHeaderData({otpToken: response.body.otpToken});
    } catch (e) {
      console.error(e);
      if (e.errorCode === 'E430057') {
        setForceResend(true);
        dispatch(SetToast(t('authentication.messages.16'), 'success'));
      } else {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      }
      setSubmitting(false);
      return Promise.reject();
    }

    try {
      const txnType = props.route.params.type;
      const reqData = props.route.params.data;

      let response;
      if (txnType === 'moneygram') {
        response = await API.API_Calls.Beneficiaries.createBeneficiary(reqData);
      } else {
        response = await API.API_Calls.Beneficiaries.createBeneficiary({
          accountHolderName: reqData.fullName,
          bankId: reqData.bankCode,
          iban: reqData.iban,
          nickName: reqData.nickName,
          relationship: reqData.relationship,
          otherRelationship: reqData.otherRelationship
            ? reqData.otherRelationship
            : undefined,
          type: reqData.type,
        });
      }
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        setSubmitting(false);
      }
      setSubmitting(false);
      props.navigation.push(
        PrivateRoutes.DASHBOARD.SEND_MONEY_ADD_BENEFICIARY_CONFIRM_SUCCESS,
        {
          id: response.body.id,
          data: props.route.params.data,
        }
      );
    } catch (e) {
      setSubmitting(false);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };

  return (
    <OTP
      {...getTestId('OTP.90448907-49ac-416b-940d-30b1509ddb42')}
      setForceResend={setForceResend}
      forceResend={forceResend}
      close={goBack}
      onSubmit={onSubmit}
      resendAction={resendOTP}
      submitting={submitting}
    />
  );
};
