//@flow
import * as React from 'react';
import {View} from 'react-native';
import Passcode from '../../components/Passcode';
import {Loader} from '../../components/Loader';
import API from '../../api';
import {SetToast} from '../../redux/redux.actions/setToast';
import {SetLoginProcessDataAction} from '../../redux/redux.actions/loginProcessActions';
import {Util} from '../../util';
import {useTranslation} from 'react-i18next';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useDispatch, useSelector} from 'react-redux';
import {PrivateRoutes, PublicRoutes} from '../../routes/RoutesList';
import OTP from '../../components/OTP';
import {SetVPanAction} from '../../redux/redux.actions/setCardsFlow';
import {SetIsTabsShowing} from '../../redux/redux.actions/setIsMenuShow';


export const Change_PinCode_OTP = (props: Props) => {
    const {t, i18n} = useTranslation();
    const reduxState: ReducerTypes = useSelector(state => state);
    const dispatch = useDispatch();
    const [forceResend, setForceResend] = React.useState(false);

    const [submitting, setSubmitting] = React.useState(false);
    const otpRef = React.useRef();

    React.useEffect(() => {
        dispatch(SetIsTabsShowing(false));
        return (() => {
            dispatch(SetIsTabsShowing(true));
        });
    }, []);

    React.useEffect(() => {
        generateOTP();
    }, []);


    const generateOTP = async () => {
        try {
            const response = await API.API_Calls.Authentication.generateOTP({
                mobileNumber: reduxState.UserDetails.mobile,
                purpose: Util.Constants.OTP_GENERATION_PURPOSE.CARD_CHANGE_PIN,
            });
            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
            }
            otpRef.current = response.body.OTPReference;
            API.setHeaderData({otpToken: response.body.OTPToken});
        } catch (e) {
            dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        }
    };

    const resendOTP = async () => {
        try {
            setSubmitting(true);
            const response = await API.API_Calls.Authentication.resendOTP({
                mobileNumber: reduxState.UserDetails.mobile,
                purpose: Util.Constants.OTP_GENERATION_PURPOSE.CARD_CHANGE_PIN,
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
                mobileNumber: reduxState.UserDetails.mobile,
                purpose: Util.Constants.OTP_GENERATION_PURPOSE.CARD_CHANGE_PIN,
            });
            if (response.withError === true) {
                if (response.errorCode === 'E430057') {
                    setForceResend(true);
                    dispatch(SetToast(t('authentication.messages.16'), 'success'));
                } else {
                    dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                }
                setSubmitting(false);
                return;
            } else {
                // //set OTP in reducer
                // console.log(props.route.params);
                //
                // dispatch(SetVPanAction(props.route.params.vPan));
                // setSubmitting(false);
                // props.navigation.navigate(PrivateRoutes.CARDS.CHANGE_PIN_PASSCODE_SUCCESS);
                API.setHeaderData({otpToken:response.body.otpToken});
                try {
                    const randomKey = Util.Functions.GenerateRandomKey(16);
                    console.log("HERE IN NO 111111", randomKey)
                    const encryptedData = await Util.Functions.RSAEncryption(randomKey.base64Key, 'cardsEncryption');
                    console.log("HERE IN NO 222222",reduxState.CardsFlow.newPinCode)
                    const encryptedNewPin = Util.Functions.AESEncryption(reduxState.CardsFlow.newPinCode,randomKey.base64Key);
                    console.log("HERE IN NO 3333")
                    console.log(encryptedNewPin)
                   // const encryptedOldPin = Util.Functions.AESEncryption(reduxState.CardsFlow.oldPinCode, randomKey);
                   //  console.log("HERE IN NO 44444",response)
                    API.setHeaderData({cardEncryption: encryptedData});
                    console.log("HERE IN NO VPAN",reduxState.CardsFlow.vPan)
                    const response = await API.API_Calls.Cards.cardPinManage({
                        vPan: reduxState.CardsFlow.vPan,
                        //  oldPin: encryptedOldPin,
                        newPin: encryptedNewPin,
                        customerCode: reduxState.UserDetails.consumerId,
                    });
                    if (response.withError === true) {
                        // console.log('_____________________________');
                        // console.log('ERROR IN THE API CALL');
                        // console.log('_____________________________');
                        // console.log(response);
                        // props.navigation.navigate(PrivateRoutes.CARDS.CHANGE_PIN_PASSCODE_SUCCESS);
                        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                    } else {
                        setSubmitting(false);
                        props.navigation.navigate(PrivateRoutes.CARDS.CHANGE_PIN_PASSCODE_SUCCESS,{
                            cardDetails: props.route.params.cardDetails,
                        });
                    }
                } catch (e) {
                    dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
                    reject();
                    setSubmitting(false);
                    return;
                }
            }
        } catch (e) {
            if (e.errorCode === 'E430057') {
                setForceResend(true);
                dispatch(SetToast(t('authentication.messages.16'), 'success'));
            } else {
                dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
            }
            setSubmitting(false);
        }

        // try {
        //   const reqData = props.route.params.data;
        //   const response = await API.API_Calls.Cards.cardPinManage({
        //     Vpan: reqData.Vpan,
        //     expiryDate: reqData.ExpiryDate,
        //     oldPin:  reqData.OldPin,
        //     newPin:  reqData.NewPin,
        //     customerCode:  reqData.CustomerCode
        //   });
        //   if (response.withError === true) {
        //     dispatch(SetToast(API.getErrorMessage(response.errorCode), "danger"));
        //     setSubmitting(false);
        //   }
        //   setSubmitting(false);
        //   props.navigation.push(PrivateRoutes.CARDS.CHANGE_PIN_PASSCODE, {
        //     id: response.body.id,
        //     data: props.route.params.data,
        //   });
        // } catch (e) {
        //   dispatch(SetToast(API.getErrorMessage(e.errorCode, e), "danger"));
        // }
    };
    const close = () => {
        //if the user clicks on back we will redirect to Cards page
        props.navigation.goBack();
    };


    return (
        <View style={{flex: 1}}>

            <OTP setForceResend={setForceResend} forceResend={forceResend}
                 close={close} onSubmit={onSubmit} resendAction={resendOTP} submitting={submitting}/>

            <Loader visible={submitting}/>
        </View>
    );
};
