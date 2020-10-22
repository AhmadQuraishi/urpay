// @flow
import * as React from 'react';
import {View, Image, Modal, TouchableOpacity} from 'react-native';
import {RNCamera} from 'react-native-camera';
import * as Keychain from 'react-native-keychain';
import AsyncStorage from "@react-native-community/async-storage";
import style from './style';
import Icon from "../../components/Icons";
import Text from "../../components/Text";
import API from '../../API';
import {Util} from "../../util";
import {AppHeader} from "../../components/AppHeader";
import StandardButton from "../../components/buttons/Button";
import Passcode from "../auth.passcode";
import Toast from "../../redux.reducers/toasts";
import CustomToast from "../../components/customToast";
import {LOGIN_STATUS, SetLoginStatus} from "../../redux.actions/setLoginStatus";
import {useDispatch} from "react-redux";
import SetUserDetails from "../../redux.actions/setUserDetails";
import {Loader} from "../../components/Loader";
import {SetToast} from "../../redux.actions/setToast";
import {useRoute, useNavigation} from "@react-navigation/native";


type Props = {};
export const Login_WithCamera = (props: Props): * => {
    const dispatch = useDispatch();
    const [isPasscodeVisible, setIsPasscodeVisible] = React.useState(false);
    const [submitting, setSubmitting] = React.useState(false);
    const [userDisplayName, setUserDisplayName] = React.useState(null);


    React.useEffect(() => {
        AsyncStorage.getItem('name')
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
        await Keychain.resetGenericPassword();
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
            <View style={style.mainContainer}>
                <RNCamera captureAudio={false} style={{width: '100%', height: '100%'}}/>
                <View style={style.overlay}/>
                <Icon name={'Scanning'} width={300} height={300} fill={'rgba(255,255,255,0.5)'}
                      style={{position: 'absolute'}}/>
                <View style={style.centerIcon}>
                    <View style={{width: 30, height: 30}}>
                        <Icon name={'ScanQR'}/>
                    </View>
                    <Text style={{
                        marginTop: 3,
                        textAlign: 'center',
                        color: '#fff',
                        fontSize: Util.Functions.FontSize(8),
                        fontWeight: "300",
                    }}>Scan QR Code</Text>
                </View>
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
                <View style={style.footerContainer}>
                    <StandardButton label={'Login'} loading={false} action={onLogin} style={style.loginButt}/>
                    <View style={style.footerBarcodeSection}>
                        <Icon name={'MyQR'} width={30} height={30} fill={'#fff'} style={style.showQRCodeIcon}/>
                        <View style={{alignItems: 'center'}}>
                            <Icon name={'ArrowUp'} width={15} height={15} fill={'#fff'}/>
                            <Text style={style.showQRCodeLabel}>Show My QR Code</Text>
                        </View>
                    </View>
                </View>
            </View>
            <Loader visible={submitting}/>
            <Modal visible={isPasscodeVisible} animationType={'slide'}>
                <CustomToast>
                    <Passcode close={() => {
                        setIsPasscodeVisible(false)
                    }} isLogin={true}/>
                </CustomToast>
            </Modal>
        </>
    );
};
