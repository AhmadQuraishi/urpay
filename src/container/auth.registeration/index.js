// @flow
import * as React from 'react';
import {View, Dimensions, TouchableOpacity} from 'react-native';
import {useDispatch} from 'react-redux';
import {Field} from 'formik';
import style from './style';
import i18n from '../../i18next/i18n';
import API from '../../api';
import {AppHeader} from '../../components/AppHeader';
import InputField from '../../components/inputFields/TextInputField';
import Button from '../../components/Button';
import Text from '../../components/Text';
import {SetToast} from '../../redux/redux.actions/setToast';
import {Form} from '../../components/Form';
import FormBody from '../../components/FormBody';
import {Util} from '../../util';
import {AppStyles} from '../../App.style';
import {SetLoginProcessDataAction} from '../../redux/redux.actions/loginProcessActions';
import {useTranslation} from 'react-i18next';
import Card from '../../components/Card';
import Icon from '../../components/Icons';
import LinearGradient from 'react-native-linear-gradient';
import {GradientContainer} from '../../components/GradientContainer';
import {MoreOptions} from '../auth.login.withCamera/MoreOption';

type Props = {
  navigation: any,
  route: any,
};
export const Registration = (props: Props) => {
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const idRef = React.useRef();
  const [showMoreOptions, setShowMoreOptions] = React.useState(false);

  const {width, height} = Dimensions.get('window');
  React.useEffect(() => {
    //clear flag in case the user cancel change mobile number
    dispatch(
      SetLoginProcessDataAction({
        isChangeMobile: undefined,
        isChangeMobileRequireVerification: undefined,
      }),
    );
  }, []);

  const goBack = React.useCallback(() => {
    props.navigation.navigate('Tour');
  }, []);

  const navigateToLogin = React.useCallback(() => {
    props.navigation.push('Login');
  }, []);

  const otpAndNavigate = async (mobile, id, registrationInfo, actions) => {
    //send the OTP
    try {
      let otpPurpose;
      if (registrationInfo.isRegistered === false) {
        otpPurpose =
          Util.Constants.OTP_GENERATION_PURPOSE.CONSUMER_REGISTRATION;
      } else {
        if (registrationInfo.isMobileChanged === true) {
          otpPurpose =
            Util.Constants.OTP_GENERATION_PURPOSE.CONSUMER_LOGIN_NEW_MOBILE;
        } else {
          otpPurpose = Util.Constants.OTP_GENERATION_PURPOSE.CONSUMER_LOGIN;
        }
      }

      const response = await API.API_Calls.Authentication.generateOTP({
        mobileNumber: mobile,
        purpose: otpPurpose,
      });

      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        actions.setSubmitting(false);
        return;
      } else {
        actions.setSubmitting(false);

        //set data in reducer
        dispatch(
          SetLoginProcessDataAction({
            mobile: mobile,
            poiNumber: id,
            otpRef: response.body.OTPReference,
            otpToken: response.body.OTPToken,
            otpPurpose: otpPurpose,
          }),
        );
        API.setHeaderData({otpToken: response.body.OTPToken});
        if (registrationInfo.isRegistered === false) {
          props.navigation.push('Registration_OTP');
        } else {
          props.navigation.push('Login_OTP');
        }
      }
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'warning'));
      actions.setSubmitting(false);
    }
  };
  const onMenuToggle = React.useCallback(async () => {
    setShowMoreOptions(!showMoreOptions);
  }, [showMoreOptions]);
  /**
   * handle form submit
   * @type {function(*, *): Promise<undefined>}
   */
  const onSubmit = React.useCallback(async (values, actions) => {
    //get mobile number and concatenate with '05';
    const mobile = Util.Constants.COUNTRY_CODE + values.mobile.substring(1);

    //check if the user is registered and based on that we will redirect the user
    let registrationInfo: {isRegistered: boolean, isMobileChanged: boolean};
    let preLoginResponse;
    let otpPurpose;
    try {
      //check if the user is registered in
      preLoginResponse = await API.API_Calls.Authentication.preLogin({
        mobile: mobile,
        poiNum: values.id,
      });

      //check if there is an error
      if (preLoginResponse.withError === true) {
        dispatch(
          SetToast(API.getErrorMessage(preLoginResponse.errorCode), 'danger'),
        );
        actions.setSubmitting(false);
        return;
      } else if (preLoginResponse.body.isRegistered === true) {
        registrationInfo = {
          isRegistered: true,
          isMobileChanged: preLoginResponse.body.isMobileChanged,
        };
      } else {
        registrationInfo = {
          isRegistered: false,
          isMobileChanged: false,
        };
      }
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'warning'));
      actions.setSubmitting(false);
      return;
    }

    //check if the user is trying to change mobile number.
    if (
      registrationInfo.isRegistered === true &&
      registrationInfo.isMobileChanged === true
    ) {
      Util.Functions.Alert(
        'Change Mobile',
        'Are you sure you want to change mobile number?',
        '33',
        'Yes',
        'Cancel',
        async (id, isSuccess) => {
          if (isSuccess) {
            try {
              const response = await API.API_Calls.Authentication.validateMobileChange(
                {
                  consumerId: values.id,
                  newMobileNumber: mobile,
                },
              );
              if (response.withError === true) {
                dispatch(
                  SetToast(API.getErrorMessage(response.errorCode), 'danger'),
                );
                actions.setSubmitting(false);
                return;
              }
              if (
                response.body.changeRule ===
                API.CONSTANTS.VALIDATE_CHANGE_MOBILE_RULES.NOT_ALLOWED
              ) {
                dispatch(
                  SetToast(
                    'You are not allowed to change mobile number. You have to verify your account',
                    'warning',
                  ),
                );
                return;
              } else if (
                response.body.changeRule ===
                API.CONSTANTS.VALIDATE_CHANGE_MOBILE_RULES.ALLOWED
              ) {
                otpPurpose =
                  Util.Constants.OTP_GENERATION_PURPOSE
                    .CONSUMER_LOGIN_NEW_MOBILE;
                dispatch(
                  SetLoginProcessDataAction({
                    isChangeMobile: true,
                    isChangeMobileRequireVerification: false,
                  }),
                );
              } else if (
                response.body.changeRule ===
                API.CONSTANTS.VALIDATE_CHANGE_MOBILE_RULES.VERIFICATION_REQUIRED
              ) {
                otpPurpose =
                  Util.Constants.OTP_GENERATION_PURPOSE
                    .CONSUMER_LOGIN_NEW_MOBILE;
                dispatch(
                  SetLoginProcessDataAction({
                    isChangeMobile: true,
                    isChangeMobileRequireVerification: true,
                  }),
                );
              } else {
                dispatch(
                  SetLoginProcessDataAction({isChangeMobile: undefined}),
                );
                dispatch(SetToast('Something wrong', 'danger'));
                return;
              }
            } catch (e) {
              console.log(e);
              dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
              return;
            }
          } else {
            return;
          }
          //send the OTP
          await otpAndNavigate(mobile, values.id, registrationInfo, actions);
        },
      );
    } else {
      await otpAndNavigate(mobile, values.id, registrationInfo, actions);
    }
  }, []);

  return (
    <GradientContainer
      colors={AppStyles.gradiant_color_1}
      style={{width: '100%', height: '100%'}}>
      <TouchableOpacity
        style={{
          position: 'absolute',
          top: AppStyles.header_height / 2,
          left: 10,
          zIndex: 2,
        }}
        onPress={onMenuToggle}>
        <Icon name={'side-menu'} width={30} height={30} fill={'#fff'} />
      </TouchableOpacity>
      <Form
        initialValues={{mobile: '', id: ''}}
        onSubmit={onSubmit}
        validateSchema={Util.FormValidations.registration}>
        {({handleSubmit, isSubmitting}) => (
          <FormBody
            containerStyle={{
              borderRadius: 10,
              height: height,
              padding: 0,
              width: width,
            }}>
            <GradientContainer
              colors={AppStyles.gradiant_color_1}
              style={{
                height: height,
                backgroundColor: AppStyles.primary_color_1,
                paddingHorizontal: 10,
                paddingTop: 80,
              }}>
              <Icon
                name={'FillBackGround'}
                width={width}
                height={height}
                style={{position: 'absolute', left: 0, bottom: 0}}
                fill={AppStyles.base_color_10}
              />
              <Icon
                name={'Verification'}
                width={40}
                height={60}
                style={{marginBottom: 40, alignSelf: 'center'}}
                fill={'blue'}
              />
              <View
                style={{
                  alignSelf: 'center',

                  width: '100%',
                  borderRadius: 15,
                  paddingHorizontal: 15,
                  backgroundColor: AppStyles.base_color_10,
                  shadowColor: AppStyles.base_color_1,
                  shadowOffset: {width: 0, height: 1},
                  shadowOpacity: 0.5,
                  shadowRadius: 5,
                  elevation: 2,
                }}>
                <Text
                  weight={'bold'}
                  size={11}
                  color={AppStyles.primary_color_1}
                  style={{marginBottom: 20, marginTop: 30}}>
                  Welcome to your URPay Wallet!
                </Text>
                <Text weight={'regular'} size={6} style={{marginBottom: 20}}>
                  Log in to your account
                </Text>
                <Field
                  name={'mobile'}
                  component={InputField}
                  keyboardType={'phone-pad'}
                  label={t('authentication.mobile')}
                  placeholder={'05XXXXXX'}
                  style={{marginBottom: 20}}
                  nextAutoSelectedRef={idRef}
                  blurOnSubmit={false}
                />
                <Field
                  forwardRef={idRef}
                  name={'id'}
                  component={InputField}
                  keyboardType={'numeric'}
                  label={t('authentication.id')}
                  placeholder={t('general.messages.1')}
                  style={{marginBottom: 20}}
                />
                <Button
                  label={t('authentication.next')}
                  action={handleSubmit}
                  loading={isSubmitting}
                  shape={'round'}
                  type={'primary'}
                  style={{width: '100%', marginTop: 20, marginBottom: 20}}
                  disabled={isSubmitting}
                />
              </View>
            </GradientContainer>
          </FormBody>
        )}
      </Form>
      <MoreOptions
        showForget={false}
        show={showMoreOptions}
        close={onMenuToggle}
      />
    </GradientContainer>
  );
};
