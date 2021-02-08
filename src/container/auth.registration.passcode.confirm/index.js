// @flow
import * as React from 'react';
import {View} from 'react-native';
import API from '../../api';
import Passcode from '../../components/Passcode';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useDispatch, useSelector} from 'react-redux';
import {Util} from '../../util';
import {SetToast} from '../../redux/redux.actions/setToast';
import SetUserDetails from '../../redux/redux.actions/setUserDetails';
import {SetLoginProcessDataAction} from '../../redux/redux.actions/loginProcessActions';
import {useTranslation} from 'react-i18next';


type Props = {};
export const Registration_ConfirmPasscode = (props: Props) => {
    const {t, i18n} = useTranslation();
    const reduxState: ReducerTypes = useSelector(state => state);
    const dispatch = useDispatch();
    const [submitting, setSubmitting] = React.useState(false);

    const onSubmit = React.useCallback(async (passcode) => {
        return new Promise(async (resolve, reject) => {
            setSubmitting(true);
            try {
                //validate passcode if match the original passcode
                if (passcode !== reduxState.LoginProcessStatues.passcode) {
                    reject();
                    dispatch(SetToast(t('authentication.messages.22'), 'warning'));
                    setSubmitting(false);
                    return;
                }

                //call consumer on boarding to create the user
                var response = await API.API_Calls.Authentication.consumerOnBoarding({
                    OTPRefrence: reduxState.LoginProcessStatues.otpRef,
                    passCode: reduxState.LoginProcessStatues.passcode,
                    mobileNumber: reduxState.LoginProcessStatues.mobile,
                    poiNum: reduxState.LoginProcessStatues.poiNumber,
                });


                if (response.withError === true) {
                    dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                    //stop loader
                    setSubmitting(false);
                    return;
                } else {
                    //set user details in redux state
                    dispatch(SetUserDetails({
                        consumerId: response.body.consumerId,
                        userId: reduxState.LoginProcessStatues.poiNumber,
                        mobile: reduxState.LoginProcessStatues.mobile,
                        wallets: [{
                            id: response.body.walletNum,
                            tier: response.body.walletTier,
                            type: Util.Constants.WALLET_TYPES.CONSUMER,
                        }],
                    }));

                    //set IsDeviceLoggedIn as true in async storage
                    await Util.SharedProcess.SaveLoggedInUserInLocalStorage({
                        isLoggedIn: 'true',
                        consumerId: response.body.consumerId,
                    });
                }
                resolve();
            } catch (e) {
                setSubmitting(false);
                dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
                reject();
                return;
            }

            try {
                var registerDeviceResponse = await API.API_Calls.Authentication.consumerRegisterDevice({
                    passcode: passcode,
                    mobile: reduxState.LoginProcessStatues.mobile,
                    poiNum: reduxState.LoginProcessStatues.poiNumber,
                    otpToken: reduxState.LoginProcessStatues.otpRef,
                });
                if (registerDeviceResponse.withError === true) {
                    dispatch(SetToast(API.getErrorMessage(registerDeviceResponse.errorCode), 'danger'));
                    setSubmitting(false);
                    return;
                } else {
                    //store device id and refresh device id in async storage
                    //store security key , device token & set IsDeviceLoggedIn as true in async storage
                    await Util.SharedProcess.SaveLoggedInUserInLocalStorage({
                        deviceToken: registerDeviceResponse.body.deviceToken,
                        refreshDeviceToken: registerDeviceResponse.body.refreshDeviceToken,
                        isLoggedIn: 'true',
                        userName: {
                            en: '',
                            ar: '',
                        },
                        consumerId: response.body.consumerId,
                    });
                    //set device ID in the header
                    API.setHeaderData({deviceToken: registerDeviceResponse.body.deviceToken});

                    //set device id in login process state to be used in biometric linking
                    dispatch(SetLoginProcessDataAction({deviceId: registerDeviceResponse.body.deviceToken}));
                }
            } catch (e) {
                setSubmitting(false);
                dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
                reject();
                return;
            }

            try {
                await Util.SharedProcess.LoginProcess({
                    passcode: passcode,
                    lang: i18n.language,
                });
                dispatch(SetLoginProcessDataAction({
                    passcode: passcode,
                }));
                resolve();
            } catch (e) {
                dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
                setSubmitting(false);
                return;
            }

            /*call ARB verification and check the response if the response is true that mean the user is verified
            * and we have to redirect to Notification & biometric page directly without asking for
            *  other type of verification*/
            const isVerified = await Util.SharedProcess.IsARBVerification(response.body.consumerId);
            setSubmitting(false);
            if (isVerified === true) {
                dispatch(SetToast(t('authentication.messages.18'), 'success'));
                const isBioSupported = await Util.Functions.IsDeviceSupportBio();
                if (isBioSupported) {
                    props.navigation.reset({index: 0, routes: [{name: 'Auth_EnableBio'}]});
                } else {
                    props.navigation.reset({index: 0, routes: [{name: 'Auth_EnableNotification'}]});
                }
            } else {
                props.navigation.navigate('Registration_SelectVerificationType');
            }
        });
    }, []);

    const close = () => {
        props.navigation.goBack();
    };
    return (
        <View style={{flex: 1}}>
            <Passcode submitting={submitting} navigation={props.navigation} close={close}
                      message={'Please enter the value'} onSubmit={onSubmit} route={props.route}
                      title={'CONFIRM PASSCODE'}/>
        </View>
    );
};
