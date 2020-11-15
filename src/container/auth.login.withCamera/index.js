// @flow
import * as React from 'react';
import {Modal, TouchableOpacity, View} from 'react-native';
import * as Keychain from 'react-native-keychain';
import AsyncStorage from "@react-native-community/async-storage";
import style from './style';
import Icon from "../../components/Icons";
import Text from "../../components/Text";
import API from '../../api';
import {Util} from "../../util";
import Button from "../../components/Button";
import CustomToast from "../../components/customToast";
import {LOGIN_STATUS, SetLoginStatus} from "../../redux/redux.actions/setLoginStatus";
import {useDispatch} from "react-redux";
import SetUserDetails from "../../redux/redux.actions/setUserDetails";
import {Loader} from "../../components/Loader";
import {SetToast} from "../../redux/redux.actions/setToast";
import {Login_WithCamera_Passcode} from "../auth.login.withCamera.passcode";
import {Pages_ScanQR} from "../../components/Pages.scanQR";
import {ClearReducer} from "../../redux/redux.actions/clearRedcuers";
import {AppHeader} from "../../components/AppHeader";
import {Navigation_MoreNav} from "../../components/Navigation.moreNav";
import {MoreOptions} from "./MoreOption";
import {Pages_DateSelection} from "../../components/Pages.DateSelection";


type Props = {};
export const Login_WithCamera = (props: Props): * => {
    const dispatch = useDispatch();
    const [isPasscodeVisible, setIsPasscodeVisible] = React.useState(false);
    const [showMoreOptions, setShowMoreOptions] = React.useState(false);
    const [submitting, setSubmitting] = React.useState(false);
    const [userDisplayName, setUserDisplayName] = React.useState(null);


    React.useEffect(() => {
        AsyncStorage.getItem(Util.Constants.ASYNC_STORAGE_KEYS.NAME)
            .then(name => {
                if (name) {
                    setUserDisplayName(name);
                } else {
                    setUserDisplayName("Hello there!")
                }
            })
    }, []);

    const onMenuToggle = React.useCallback(async () => {
        setShowMoreOptions(!showMoreOptions);
    }, [showMoreOptions]);

    const closePasscodeModal = () => {
        setIsPasscodeVisible(false);
    }

    const onLogin = React.useCallback(async () => {
        let deviceId, password;
        try {
            setSubmitting(true);
            const cred = await Util.Functions.BioAuthentication({
                accessControl: Keychain.ACCESS_CONTROL.BIOMETRY_ANY,
                authenticationPrompt: {title: "Scan QR Code"},
                accessible: Keychain.ACCESSIBLE.ALWAYS,
                authenticationType: Keychain.AUTHENTICATION_TYPE.BIOMETRICS
            });

            if (cred) {
                deviceId = cred.username;
                password = cred.password;
            } else {
                setSubmitting(false);
                setIsPasscodeVisible(true);
                return;
            }
        } catch (e) {
            setSubmitting(false);
            switch (e.code) {
                case "-128":
                    setIsPasscodeVisible(true);
                    break;
                case "-25293":
                    setIsPasscodeVisible(true);
                    console.log('user entered fingerprint multip times');
                    break;
            }
            //stop processing
            return;
        }
        //user has been authenticated using biometric
        if (deviceId && password) {
            try {
                const response = await API.API_Calls.Authentication.login({passCode: password});
                setSubmitting(false);
                if (response.withError === true) {
                    dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                } else {
                    dispatch(SetUserDetails({
                        consumerId: response.body.consumerId,
                        userId: response.body.userId,
                        mobile: response.body.mobileNumber,
                        wallets: response.body.wallets,
                        kycStatus: response.body.kycStatus,
                        kycDate: response.body.kycDate,
                        IdValidationStatus: response.body.idValidationStatus,
                        IdExpiryStatus: response.body.idExpiryStatus,
                        consumerStatus: response.body.consumerStatus,
                        consumerName: response.body.consumerName
                    }))
                    dispatch(SetLoginStatus(LOGIN_STATUS.USER_LOGGED_IN));
                }
            } catch (e) {
                console.log(e);
                setSubmitting(false);
                dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
            }
        } else {
            dispatch(SetToast(API.getErrorMessage(''), 'danger'));
            setSubmitting(false);
        }
    }, []);

    return (
        <>
            <Pages_ScanQR>
                <>
                    <AppHeader style={{position: 'absolute', top: 0, zIndex: 100}}>
                        <TouchableOpacity style={style.sideNavIconContainer} onPress={onMenuToggle}>
                            <Icon name={'side-menu'} width={30} height={30} fill={'#fff'}/>
                        </TouchableOpacity>
                    </AppHeader>
                    <View style={style.profileImgContainer}>
                        {/*<Image*/}
                        {/*    source={{uri: "https://media-exp1.licdn.com/dms/image/C4D03AQFqa0RIuMgq1w/profile-displayphoto-shrink_200_200/0?e=1602115200&v=beta&t=E_l9o9mqF0mPm6DxwFicEeUA9c4k0z4qK2ijsJvSBRk"}}*/}
                        {/*    style={style.profileImg}/>*/}
                        <View style={style.profileImg}>
                            <Icon name={'Animation_Profile'}/>
                        </View>
                        <Text style={style.userName}>
                            {userDisplayName === null ? "---" : userDisplayName}
                        </Text>
                    </View>
                    <Button type={'quaternary'} label={'Login'} loading={false} action={onLogin}
                            style={style.loginButt}/>
                </>
            </Pages_ScanQR>
            <Loader visible={submitting}/>
            <Modal visible={true} animationType={'slide'}>
                <Pages_DateSelection pageHeader={'Testing'} onClose={()=>{}}  onSubmit={()=>{}}/>
                {/*<CustomToast>*/}
                {/*    <Login_WithCamera_Passcode close={closePasscodeModal}/>*/}
                {/*</CustomToast>*/}
            </Modal>
            <MoreOptions show={showMoreOptions} close={onMenuToggle}/>
        </>
    );
};
