// @flow
import * as React from 'react';
import {Modal, TouchableOpacity, View} from 'react-native';
import * as Keychain from 'react-native-keychain';
import AsyncStorage from '@react-native-community/async-storage';
import style from './style';
import Icon from '../../components/Icons';
import API from '../../api';
import {Util} from '../../util';
import Button from '../../components/Button';
import CustomToast from '../../components/customToast';
import {LOGIN_STATUS, SetLoginStatus} from '../../redux/redux.actions/setLoginStatus';
import {useDispatch, useSelector} from 'react-redux';
import {Loader} from '../../components/Loader';
import {SetToast} from '../../redux/redux.actions/setToast';
import {Login_WithCamera_Passcode} from '../auth.login.withCamera.passcode';
import {Pages_ScanQR} from '../../components/Pages.scanQR';
import {AppHeader} from '../../components/AppHeader';
import {MoreOptions} from './MoreOption';
import {QRModal} from '../../components/QRModal';
import {ProfilePicture} from '../../components/ProfilePicture';
import {useTranslation} from 'react-i18next';
import {TransferProcess} from '../../components/TransferProcess';
import type {QRType} from '../../util/types';
import {SetLoginProcessDataAction} from '../../redux/redux.actions/loginProcessActions';
import type {ReducerTypes} from '../../redux/redux.reducers';


type Props = {};
export const Login_WithCamera = (props: Props): * => {
    const dispatch = useDispatch();
    const reduxState: ReducerTypes = useSelector(state => state);
    const {t, i18n} = useTranslation();
    const [showQR, setShowQR] = React.useState(false);
    const [isPasscodeVisible, setIsPasscodeVisible] = React.useState(false);
    const [enableQRScanning, setEnableQRScanning] = React.useState(true);
    const [showMoreOptions, setShowMoreOptions] = React.useState(false);
    const [submitting, setSubmitting] = React.useState(false);
    const [userDisplayName, setUserDisplayName] = React.useState(null);
    const [txnDetails, setTxnDetails] = React.useState<null | QRType>(null);
    const [profileImg, setProfileImg] = React.useState(null);
    /*used to check if we have to redirect to dashboard after login. will use this in case we
     need to transfer from outside. so we dont' need to redirect to dashboard*/
    const scannedQRCodeDetails = React.useRef(null);


    React.useEffect(() => {
        getDetailsFromLocalStorage();
    }, []);

    const getDetailsFromLocalStorage = async () => {
        try {
            const [name, img, poi, mobile] = await Promise.all([
                AsyncStorage.getItem(Util.Constants.ASYNC_STORAGE_KEYS.NAME),
                AsyncStorage.getItem(Util.Constants.ASYNC_STORAGE_KEYS.IMG),
                AsyncStorage.getItem(Util.Constants.ASYNC_STORAGE_KEYS.POI),
                AsyncStorage.getItem(Util.Constants.ASYNC_STORAGE_KEYS.MOBILE),
            ]);

            if (name) {
                const {en, ar} = JSON.parse(name);
                if (i18n.language === 'en') {
                    setUserDisplayName(en);
                } else {
                    setUserDisplayName(ar);
                }
            } else {
                setUserDisplayName(t('loginWithCamera.helloThere'));
            }
            if (poi && mobile) {
                dispatch(SetLoginProcessDataAction({
                    poiNumber: poi,
                    mobile: mobile,
                }));
            }

            //set Image after getting it from local storage
            setProfileImg(img);
        } catch (e) {
            console.log(e);
        }

    };

    const onMenuToggle = React.useCallback(async () => {
        setShowMoreOptions(!showMoreOptions);
    }, [showMoreOptions]);


    const showQRToggle = React.useCallback(() => {
        setShowQR(!showQR);
    }, [showQR]);

    /**
     * QR code scanned and we get the code. we are going to stop scanning until we validate the code
     * @type {function(*=): void}
     */
    const QRCodeScanned = async (code) => {
        //read QR DATA

        //close my qr code in case its open
        setShowQR(false);
        setEnableQRScanning(false);
        const result = Util.Functions.GetDataFromQR(code);
        if (result) {
            scannedQRCodeDetails.current = result;
            const isActive = await onLogin(true);
            if (isActive === false) {
                dispatch(SetToast('Your wallet is not active', 'warning'));
                setEnableQRScanning(true);
                return;
            }
            if (scannedQRCodeDetails.current === null) {
                setTxnDetails(result);
            }
        } else {
            dispatch(SetToast(t('general.messages.6'), 'warning'));
            setEnableQRScanning(true);
            scannedQRCodeDetails.current = null;
        }
    };


    const closePasscodeModal = (isSuccess: boolean) => {
        setIsPasscodeVisible(false);
        if (scannedQRCodeDetails.current !== null && isSuccess === true) {
            setTxnDetails(scannedQRCodeDetails.current);
        }
        scannedQRCodeDetails.current = null;
    };

    /**
     * Close transfer pop-up that appear when we scan the QR code
     * @type {function(): void}
     */
    const closeTransferModal = React.useCallback(() => {
        setTxnDetails(null);
        setEnableQRScanning(true);
    }, []);

    const onLogin = async (isQRScanning: boolean = false) => {

        setEnableQRScanning(false);
        let deviceId, password;
        try {
            setSubmitting(true);
            const isBioEnabled = await Util.Functions.IsDeviceSupportBio();
            const cred = await Util.Functions.BioAuthentication({
                accessControl: Keychain.ACCESS_CONTROL.BIOMETRY_CURRENT_SET,
                authenticationPrompt: {title: t('general.biometricLogin')},
                accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED,
                authenticationType: Keychain.AUTHENTICATION_TYPE.BIOMETRICS,
            });


            if (cred && isBioEnabled) {
                //clear qr data because we don't need it. once we finished biometric will execute txn
                scannedQRCodeDetails.current = null;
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
                case '-128':
                    setIsPasscodeVisible(true);
                    break;
                case '-25293':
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
                setSubmitting(true);
                const response = await Util.SharedProcess.LoginProcess({passcode: password, lang: i18n.language});

                setSubmitting(false);
                if (isQRScanning !== true) {
                    dispatch(SetLoginStatus(LOGIN_STATUS.USER_LOGGED_IN));
                } else {
                    if (response.consumerStatus === Util.Constants.USER_STATUS.INACTIVE) {
                        return Promise.resolve(false);
                    }
                }
            } catch (e) {
                setSubmitting(false);
                dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
            }
        } else {
            dispatch(SetToast(API.getErrorMessage(''), 'danger'));
            setSubmitting(false);
            setEnableQRScanning(false);
        }
    };

    const getQRType = () => {
        if (txnDetails.PointofInitiationMethod === '12') {
            return ('dynamic');
        } else {
            return ('static');
        }
    };


    const getProfileImg = (img) => {
        if (img) {
            return Util.Functions.GetProfileImageURI(img, 'small');
        } else {
            return null;
        }
    };

    return (
        <>
            <Pages_ScanQR style={{flex: 1, zIndex: 1}} showQRCode={showQRToggle} scannedQRCode={QRCodeScanned}
                          enableQRScanning={enableQRScanning}>
                <>
                    <AppHeader style={{position: 'absolute', top: 0, left: 0, zIndex: 100}} withGradiant={false}>
                        <TouchableOpacity style={style.sideNavIconContainer} onPress={onMenuToggle}>
                            <Icon name={'side-menu'} width={30} height={30} fill={'#fff'}/>
                        </TouchableOpacity>
                    </AppHeader>
                    <ProfilePicture mainContainerStyle={style.profileImgContainer} profileName={userDisplayName}
                                    img={getProfileImg(profileImg)}/>
                    <Button type={'primary'} label={t('authentication.login')} disabled={submitting}
                            loading={submitting} action={onLogin}
                            style={style.loginButt}/>
                </>
            </Pages_ScanQR>
            <Loader visible={submitting}/>
            {isPasscodeVisible&&<View style={{position:'absolute',zIndex:10,height:"100%",width:"100%"}}>
                <CustomToast>
                    <Login_WithCamera_Passcode close={closePasscodeModal}
                                               isScanningQRCode={scannedQRCodeDetails.current !== null}/>
                </CustomToast>
            </View>}
            {showQR && <QRModal close={showQRToggle}/>}
            <MoreOptions show={showMoreOptions} close={onMenuToggle}/>
            {
                txnDetails !== null &&
                <View style={style.txnContainer}>
                    <TransferProcess transferType={txnDetails.to === 'merchant' ? 'toMerchant' : 'toWallet'}
                                     amount={txnDetails.PointofInitiationMethod === '12' ? parseFloat(txnDetails.transAmount) : null}
                                     sendTo={txnDetails.to === 'merchant' ? txnDetails.additionalData.TerminalLabel : txnDetails?.templateContent?.SAQRid}
                                     close={closeTransferModal}
                                     qrType={txnDetails.to === 'merchant' ? getQRType() : null}/>
                </View>
            }
        </>
    );
};
