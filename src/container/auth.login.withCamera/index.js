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


type Props = {};
export const Login_WithCamera = (props: Props): * => {
    const dispatch = useDispatch();
    const [isPasscodeVisible, setIsPasscodeVisible] = React.useState(false);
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

    const onMenuPress = React.useCallback(async () => {
        await AsyncStorage.clear();
        await Util.Functions.ResetBio();
        dispatch(ClearReducer());
        dispatch(SetLoginStatus(LOGIN_STATUS.DEVICE_NOT_REGISTERED));
        props.navigation.navigate('Registration');
    }, []);

    const onLogin = React.useCallback(async () => {
        const type = await Keychain.getSupportedBiometryType();
        const isBioEnabled = await AsyncStorage.getItem("bio");
        if (isBioEnabled !== "enabled") {
            setIsPasscodeVisible(true);
            return;
        }

        let credentials;
        try {
            credentials = await Keychain.getGenericPassword({
                accessControl: Keychain.ACCESS_CONTROL.BIOMETRY_ANY,
                authenticationPrompt: {title: "Scan QR Code"},
                accessible: Keychain.ACCESSIBLE.ALWAYS,
                authenticationType: Keychain.AUTHENTICATION_TYPE.BIOMETRICS
            });
        } catch (e) {
            console.log(e.code);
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
        }

        try {
            if (credentials) {
                setSubmitting(true);
                const walletDts = await Util.Functions.LoginProcess(credentials.username, credentials.password);
                dispatch(SetUserDetails(walletDts));
                setSubmitting(false);
                dispatch(SetLoginStatus(LOGIN_STATUS.USER_LOGGED_IN));
            } else {
                setSubmitting(false);
                setIsPasscodeVisible(true);
            }
        } catch (e) {
            console.log(e);
            setSubmitting(false);
            if (e === "E430043") {
                AsyncStorage.clear();
                dispatch(SetLoginStatus(LOGIN_STATUS.DEVICE_NOT_REGISTERED));
            }
            dispatch(SetToast(API.HandleErrorMessages(e)));
        }
    }, []);
    return (
        <>
            <Pages_ScanQR>
                <>
                    <TouchableOpacity style={style.sideNavIconContainer} onPress={onMenuPress}>
                        <Icon name={'side-menu'} width={30} height={30} fill={'#fff'}/>
                    </TouchableOpacity>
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
                    <Button type={'quaternary'} label={'Login'} loading={false} action={onLogin} style={style.loginButt}/>
                </>
            </Pages_ScanQR>
            <Loader visible={submitting}/>
            <Modal visible={isPasscodeVisible} animationType={'slide'}>
                <CustomToast>
                    <Login_WithCamera_Passcode/>
                </CustomToast>
            </Modal>
        </>
    );
};
