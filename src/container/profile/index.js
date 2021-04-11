import React, {useState} from 'react';
import {Linking, Modal, ScrollView, TouchableOpacity, View} from 'react-native';
import {launchImageLibrary} from 'react-native-image-picker';
import AsyncStorage from '@react-native-community/async-storage';
import Axios from 'axios';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';
import style from './style';
import API from '../../api';
import Icon from '../../components/Icons';
import {AppStyles} from '../../App.style';
import {AppHeader} from '../../components/AppHeader';
import {Util} from '../../util';
import Text from '../../components/Text';
import {Profile_OptionItem} from './optionItem';
import {ProfilePicture} from '../../components/ProfilePicture';
import {QRModal} from '../../components/QRModal';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {SetToast} from '../../redux/redux.actions/setToast';
import {Loader} from '../../components/Loader';
import CustomToast from '../../components/customToast';
import {Profile_ChangeBiometricStatus_Passcode} from '../profile.changeBiometricStatus.passcode';
import SetComingSoon from '../../redux/redux.actions/setShowComingSoon';
import {GradientContainer} from '../../components/GradientContainer';
import SetUserDetails from '../../redux/redux.actions/setUserDetails';
import {PrivateRoutes} from '../../routes/RoutesList';

const Profile = (props) => {
    const {navigation} = props;
    const {t, i18n} = useTranslation();
    const reduxState: ReducerTypes = useSelector(state => state);
    const dispatch = useDispatch();
    const [showQR, setShowQR] = React.useState(false);
    const [loading, setLoader] = React.useState(false);
    const [settings, setSettings] = React.useState({
        allowNotifications: reduxState.UserDetails.isNotificationsAllowed,
        allowShowName: reduxState.UserDetails.showName,
        showProfilePic: reduxState.UserDetails.showProfilePic,
        profilePic: reduxState.UserDetails.profilePic,
        allowQRPaymentBeforeLogin: reduxState.UserDetails.allowQRCodePaymentBeforeLogin,
    });

    const [isBioEnabled, setIsBioEnabled] = useState(false);
    const [showAuth, setShowAuth] = useState(false);

    React.useEffect(() => {
        AsyncStorage.getItem(Util.Constants.ASYNC_STORAGE_KEYS.BIO).then(val => {
            if (val === 'true') {
                setIsBioEnabled(true);
            } else {
                setIsBioEnabled(false);
            }
        });
    }, [showAuth]);

    const ConfigProfile = [
        {
            label: t('profile.personalInformation'),
            icon: 'Profile',
            action: () => navigation.navigate('ProfileKYC'),
        },
        {
            label: t('profile.myPreferences'),
            icon: 'Preferences',
            action: () => dispatch(SetComingSoon(true)),
        },
        {
            label: t('profile.yourLimits'),
            icon: 'Preferences',
            action: () => {
                navigateToTierLimits();
            },
        },
        {
            label: t('profile.mangeCards'),
            icon: 'Preferences',
            action: () => {
                navigation.push(PrivateRoutes.DASHBOARD.ProfileManageCards);
            },
        },
        {
            label: t('profile.manageDevices'),
            icon: 'Preferences',
            action: () => {
                navigation.push(PrivateRoutes.DASHBOARD.PROFILE_MANAGE_DEVICES);
            },
        },
    ];

    const configPrivacy = [
        {
            label: t('profile.notification'),
            icon: 'Notification2',
            isToggle: true,
            action: (value) => setSettingsItem('allowNotifications', value),
            //read the value from redux state
            value: reduxState.UserDetails.isNotificationsAllowed,
        },
        {
            label: t('profile.showName'),
            icon: 'Notification2',
            isToggle: true,
            action: (value) => setSettingsItem('allowShowName', value),
            value: settings.allowShowName,
        },
        {
            label: t('profile.showProfilePic'),
            icon: 'Notification2',
            isToggle: true,
            action: (value) => setSettingsItem('showProfilePic', value),
            value: settings.showProfilePic,
        },
    ];

    const configSecurity = [
        {
            label: t('profile.biometricAuth'),
            subText: null,
            isToggle: true,
            icon: 'Fingerprints',
            value: isBioEnabled,
            action: (value) => toggleBio(value),
        },
        {
            label: t('profile.qrPayment'),
            subText: t('profile.enableBeforeLogin'),
            icon: 'QRPayment',
            value: false,
            action: () => dispatch(SetComingSoon(true)),
        },
        {
            label: t('profile.nfcPayments'),
            subText: t('profile.enableBeforeLogin'),
            icon: 'NFC',
            value: false,
            action: () => dispatch(SetComingSoon(true)),
        },
    ];


    const setSettingsItem = async (type: string, value) => {
        let newSettings = {...settings};
        //will be used to reset to the old values in case of failur request
        const oldValues = {...settings};
        switch (type) {
            case 'allowNotifications':
                //open settings and stop the function, we dont' have to do any call
                Linking.openSettings();
                return;
                break;
            case 'allowShowName':
                newSettings.allowShowName = value;
                break;
            case 'showProfilePic':
                newSettings.showProfilePic = value;
                break;
            case 'allowQRPaymentBeforeLogin':
                newSettings.allowQRPaymentBeforeLogin = value;
                break;
            case 'profilePic':
                newSettings.profilePic = value;
        }

        try {
            setLoader(true);
            setSettings(newSettings);
            const response = await API.API_Calls.ConsumerMng.updateProfileSettings({
                consumerId: reduxState.UserDetails.consumerId,
                showProfilePicture: newSettings.showProfilePic,
                showName: newSettings.allowShowName,
                preferredLanguage: i18n.language.toUpperCase(),
                profilePicture: newSettings.profilePic,
                allowPushNotifications: true,
                allowQRPaymentBeforeLogin: newSettings.allowQRPaymentBeforeLogin,
            });
            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                setLoader(false);
                setSettings(oldValues);
            } else {
                await Util.SharedProcess.GetConsumerDetails(reduxState.UserDetails.consumerId);
                setLoader(false);
            }
        } catch (e) {
            dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
            setLoader(false);
        }
    };

    const toggleBio = async (value) => {
        if (value === false) {
            await Util.Functions.ResetBio();
            await AsyncStorage.removeItem(Util.Constants.ASYNC_STORAGE_KEYS.BIO);
            setIsBioEnabled(false);
        } else {
            const isBioEnabled = await Util.Functions.IsDeviceSupportBio();
            if (isBioEnabled === false) {
                Util.Functions.Alert(t('authentication.enableBio'), t('authentication.messages.20'), '3', t('general.ok'), null, (x, isOk) => {
                });
            } else {
                setShowAuth(true);
            }
        }
    };

    const goBack = React.useCallback(() => {
        props.navigation.goBack();
    }, []);

    const QRToggle = React.useCallback(() => {
        setShowQR(!showQR);
    }, [showQR]);

    const selectImg = React.useCallback(() => {
        // dispatch(SetComingSoon(true));
        // return;
        launchImageLibrary({
            mediaType: 'photo',
            quality: 0.8,
            includeBase64: false,
        }, onImageSelected);
    }, []);

    const onImageSelected = async (response) => {
        try {
            console.log(response);
            setLoader(true);
            const formData = new FormData();
            formData.append('files', {
                uri: Platform.OS === 'ios' ? response.uri.replace('file://', '/private') : response.uri,
                name: 'profile.png',
                type: 'image/png',
            });
            formData.append('userId', reduxState.UserDetails.consumerId);

            const uploadResponse = await API.API_Calls.General.updateProfileImg(formData);
            setSettingsItem('profilePic', `${uploadResponse.hash}${uploadResponse.ext}`);
            setLoader(false);
            dispatch(SetToast('Upload successfully', 'success'));
        } catch (e) {
            setLoader(false);
            dispatch(SetToast('Error while Uploading Image', 'danger'));
            console.log(e);
        }

    };

    const readProfileImg = (img) => {
        if (img) {
            return Util.Functions.GetProfileImageURI(img, 'small');
        } else {
            return null;
        }
    };

    const navigateToTierLimits = () => {
        props.navigation.push('ProfileLimits');
    };

    return (
        <View style={{flex: 1}}>
            <GradientContainer colors={AppStyles.gradiant_color_1}>
                <AppHeader headerText={t('profile.profile')} style={{backgroundColor: 'transparent'}}
                           leftIcon={{icon: 'Back', action: goBack}}/>
                <View style={style.header}>
                    <ProfilePicture imgSize={70} showName={false} onClick={selectImg} profileName={null}
                                    img={readProfileImg(settings.profilePic)}/>
                    <View style={style.nameRowContainer}>
                        <View style={{flex: 1}}/>
                        <View style={{flex: 2, alignItems: 'center'}}>
                            <Text size={8} weight={'regular'}
                                  style={{color: AppStyles.base_color_10, textAlign: 'center'}}>
                                {reduxState.UserDetails.showingNameBasedOnLang}
                            </Text>
                        </View>
                        <TouchableOpacity style={{flex: 1, alignItems: 'flex-end'}} onPress={QRToggle}>
                            <Icon
                                name="MyQR2"
                                fill={'#fff'}
                                height={30}
                                width={30}/>
                        </TouchableOpacity>
                    </View>
                </View>
            </GradientContainer>
            <ScrollView showsVerticalScrollIndicator={false} style={[style.main]}
                        contentContainerStyle={style.mainContainer}>
                <View style={{marginTop: 20}}>
                    <Text size={3} weight={'light'} style={style.headers}>{t('profile.profile')}</Text>
                    {
                        ConfigProfile.map((data, index) => {
                            return (
                                <Profile_OptionItem key={index} isToggle={false} icon={data.icon} label={data.label}
                                                    onPress={data.action}/>);
                        })
                    }
                </View>
                <View style={{marginVertical: 10}}>
                    <Text size={3} weight={'light'} style={style.headers}>{t('profile.privacy')}</Text>
                    {
                        configPrivacy.map((data, index) => {
                            return (
                                <Profile_OptionItem key={index} icon={data.icon} isToggle={data.isToggle}
                                                    toggleValue={data.value} label={data.label}
                                                    onPress={data.action}/>
                            );
                        })
                    }
                </View>
                <View style={{marginVertical: 10}}>
                    <Text size={3} weight={'light'} style={style.headers}>{t('profile.security')}</Text>
                    {
                        configSecurity.map((data, index) => {
                            return (
                                <Profile_OptionItem key={index} icon={data.icon} isToggle={data.isToggle === true}
                                                    toggleValue={data.value} label={data.label}
                                                    onPress={data.action} subLabel={data.subText}/>
                            );
                        })
                    }
                </View>
            </ScrollView>
            <Modal visible={showAuth} animationType={'slide'}>
                <CustomToast>
                    <Profile_ChangeBiometricStatus_Passcode close={() => {
                        setShowAuth(false);
                    }}/>
                </CustomToast>
            </Modal>
            {
                showQR &&
                <Modal visible={true} transparent={true}>
                    <QRModal close={QRToggle}/>
                </Modal>
            }
            <Loader visible={loading}/>
        </View>
    );
};


export default Profile;
