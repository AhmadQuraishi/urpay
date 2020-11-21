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
import {QRModal} from "../../components/QRModal";
import {ProfilePicture} from "../../components/ProfilePicture";
import {TransferProcess} from "../../components/TransferProcess";


type Props = {};
export const Login_WithCamera = (props: Props): * => {
    const dispatch = useDispatch();
    const [showQR, setShowQR] = React.useState(false);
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
        console.log(Util.Functions.GenerateQRCodeDATA({
            dynamic: true,
            SAQRid: 'M123456789A65432',
            ver: '010000',
            InstanceID: '01',
            dateAndTime: 'B20200122T09000120210122T090001',
            CategoryCode: '5814',
            transAmount: 15.75,
            merchantName: 'FALCON CAFE',
            merchantCity: 'RIYADH',
            crc: 6304
        }))
    }, []);

    const onMenuToggle = React.useCallback(async () => {
        setShowMoreOptions(!showMoreOptions);
    }, [showMoreOptions]);

    const closePasscodeModal = () => {
        setIsPasscodeVisible(false);
    }

    const showQRToggle = React.useCallback(() => {
        setShowQR(!showQR);
    }, [showQR]);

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
                console.log('RES: ', response.body.wallets);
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
            <Pages_ScanQR showQRCode={showQRToggle}>
                <>
                    <AppHeader style={{position: 'absolute', top: 0, zIndex: 100}}>
                        <TouchableOpacity style={style.sideNavIconContainer} onPress={onMenuToggle}>
                            <Icon name={'side-menu'} width={30} height={30} fill={'#fff'}/>
                        </TouchableOpacity>
                    </AppHeader>
                    <ProfilePicture mainContainerStyle={style.profileImgContainer}/>
                    <Button type={'quaternary'} label={'Login'} loading={false} action={onLogin}
                            style={style.loginButt}/>
                </>
            </Pages_ScanQR>
            <Loader visible={submitting}/>
            <Modal visible={isPasscodeVisible} animationType={'slide'}>
                <CustomToast>
                    <Login_WithCamera_Passcode close={closePasscodeModal}/>
                </CustomToast>
            </Modal>
            {showQR && <QRModal close={showQRToggle}/>}
            <MoreOptions show={showMoreOptions} close={onMenuToggle}/>
            <TransferProcess transferType={'toMerchant'} close={() => (null)}/>
        </>
    );
};
