// @flow

import {useTheme} from 'src/Theme/useTheme';
import API from '../../../api';
import {AppHeader} from '../../../components/AppHeaderV2';
import {HeaderWithSteps} from '../../../components/HeaderWithSteps';
import {Loader} from '../../../components/Loader';
import OTP from '../../../components/OTPV2';
import PageContainer from '../../../components/PageContainer';
import {
  PrivateRoutes as PRV_Routes,
  PublicRoutes as PBL_Routes,
} from '../../../routes/RoutesList';
import {useNavigation} from '@react-navigation/native';

import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {
  LOGIN_STATUS,
  SetLoginProcessDataAction,
  SetToast,
} from 'src/redux/redux.actions';
import {
  getAbsherOTPRef,
  getMobile,
  getPoiNumber,
  getLoginStatus,
  getIsTahakookVerified,
} from 'urpay/redux/redux.selectors';
import getTestId from 'urpay/utils/getTestId';

type Props = {
  navigation: any,
};
export const Login_ChangeMobile_AbsherVerification_OTP = (props: Props): * => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const loginMobile = useSelector(getMobile);
  const absherOTPRef = useSelector(getAbsherOTPRef);
  const isTahakookVerified = useSelector(getIsTahakookVerified);
  const LoginStatus = useSelector(getLoginStatus);
  const loginPoiNumber = useSelector(getPoiNumber);
  const [submitting, setSubmitting] = React.useState(false);
  const [forceResend, setForceResend] = React.useState(false);
  const lastFourDigit = loginMobile?.substr(loginMobile.length - 4);
  const navigation = useNavigation();
  const onSubmit = React.useCallback(async (otp: string) => {
    try {
      setSubmitting(true);
      const response =
        await API.API_Calls.Authentication.confirmAbsherChangeMobile({
          otpReference: absherOTPRef,
          otpValue: otp,
          newMobileNumber: loginMobile,
          isTahakookVerified,
        });
      if (response.withError === true) {
        setSubmitting(false);
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      } else if (LoginStatus === LOGIN_STATUS.USER_LOGGED_IN) {
        setSubmitting(false);
        navigation.push(PRV_Routes.CHANGE_MOBILE.Success);
      } else {
        setSubmitting(false);
        navigation.push(PBL_Routes.AUTHENTICATION.ChangeMobileSuccess);
      }
    } catch (e) {
      console.error(e);
      setSubmitting(false);
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'), e);
    }
  }, []);

  const initiateRequest = React.useCallback(async () => {
    const consumerId: string = loginPoiNumber || '';
    try {
      const response =
        await API.API_Calls.Authentication.initiateAbsherChangeMobile({
          consumerId: consumerId,
          newMobile: loginMobile,
        });

      // response.body.
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      } else {
        //store values in redux state
        dispatch(
          SetLoginProcessDataAction({
            absherOTPRef: response.body.otpReference,
            isTahakookVerified: response.body.isTahakookVerified,
          })
        );
        API.setHeaderData({
          otpToken: response.body.otpToken,
          xVerificationToken: response.body.xVerificationToken,
        });
      }
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'), e);
    }
  }, [loginPoiNumber, loginMobile]);

  return (
    <View
      {...getTestId('View.618b5e1c-5e2e-435b-9519-b530c30faa86')}
      style={{
        flex: 1,
        backgroundColor: AppStylesV2.background_default,
      }}>
      <AppHeader
        statusBarStyle={'dark-content'}
        headerText={'OTP'}
        leftIcon={{icon: 'ArrowLeft', action: navigation.goBack}}
      />
      <PageContainer
        {...getTestId('PageContainer.b65f871c-8a6b-4d4a-8ba5-fd0e441d6129')}
        bgColor={AppStylesV2.background_default}
        withBottomPadding={false}>
        <HeaderWithSteps
          {...getTestId('HeaderWithSteps.765f6f8f-c50a-42f3-8cad-083be2dbe16c')}
          title={t('VerificationCode.absher.Title')}
          subTitle={t('VerificationCode.absher.Description1')}
          containerStyle={{alignItems: 'center'}}
          subTitleAlignment="center"
        />
        <OTP
          {...getTestId('OTP.24a1f19d-046d-4839-a8dc-2626503722e9')}
          setForceResend={setForceResend}
          forceResend={forceResend}
          resendAction={initiateRequest}
          onSubmit={onSubmit}
        />
      </PageContainer>
      <Loader
        {...getTestId('Loader.88163d8e-7022-49b6-a768-67f25bec1c88')}
        visible={submitting}
      />
    </View>
  );
};
