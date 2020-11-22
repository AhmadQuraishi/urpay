import React, {useState} from 'react';
import {Image, Modal, ScrollView, StyleSheet, TouchableOpacity, View} from 'react-native';
import AsyncStorage from '@react-native-community/async-storage';
import style from './style';
import Icon from '../../components/Icons';
import Switcher from '../../components/Switcher';
import {AppStyles} from '../../App.style';
import {AppHeader} from "../../components/AppHeader";
import {Util} from "../../util";
import {useSelector} from "react-redux";
import CustomToast from "../../components/customToast";
import {Profile_ChangeBiometricStatus_Passcode} from "../profile.changeBiometricStatus.passcode";
import Text from "../../components/Text";
import {Profile_OptionItem} from "./optionItem";
import {ProfilePicture} from "../../components/ProfilePicture";
import {QRModal} from "../../components/QRModal";
import type {ReducerTypes} from "../../redux/redux.reducers";

const Profile = (props) => {
    const {navigation} = props;
    const reduxState: ReducerTypes = useSelector(state => state);
    const [showQR, setShowQR] = React.useState(false);
    const [location, setLocation] = useState(false);
    const [notifications, setNotification] = useState(false);
    const [isBioEnabled, setIsBioEnabled] = useState(false);
    const [showAuth, setShowAuth] = useState(false);

    React.useEffect(() => {
        AsyncStorage.getItem(Util.Constants.ASYNC_STORAGE_KEYS.BIO).then(val => {
            if(val === 'true'){
                setIsBioEnabled(true);
            }else{
                setIsBioEnabled(false);
            }
        })

    }, []);


    const ConfigProfile = [
        {
            label: 'Personal Information',
            icon: 'Profile',
            action: () => navigation.navigate('ProfileKYC'),
        },
        {
            label: 'My Preferences',
            icon: 'Preferences',
            action: () => console.log('clicked'),
        },
    ];

    const configPrivacy = [
        {
            label: 'Location',
            icon: 'Location',
            isToggle: true,
            action: (value) => setLocation(value),
            value: location,
        },
        {
            label: 'Notification',
            icon: 'Notification2',
            isToggle: true,
            action: (value) => setNotification(value),
            value: notifications,
        },
    ];

    const configSecurity = React.useRef([
        {
            label: 'Biometric Authentication',
            subText: null,
            isToggle: true,
            icon: 'Fingerprints',
            value: isBioEnabled,
            action: toggleBio,
        },
        {
            label: 'QR Payment',
            subText: 'Enable before login',
            icon: 'QRPayment',
            value: false,
            action: () => console.log('clicked'),
        },
        {
            label: 'NFC Payments',
            subText: 'Enable before login',
            icon: 'NFC',
            value: false,
            action: () => console.log('clicked'),
        },
    ]).current;


    const toggleBio = React.useCallback(async () => {
        setShowAuth(!showAuth);
    }, [showAuth])

    const goBack = React.useCallback(() => {
        props.navigation.goBack();
    }, []);

    const QRToggle = React.useCallback(() => {
        setShowQR(!showQR);
    }, [showQR]);
    return (
        <>
            <AppHeader headerText={'Profile'} leftIcon={{icon: "Back", action: goBack}}/>
            <View style={{flex: 1}}>
                <View style={style.header}>
                    <ProfilePicture imgSize={70} showName={false}/>
                    <View style={style.nameRowContainer}>
                        <View style={{flex: 1}}/>
                        <View style={{flex: 2, alignItems: 'center'}}>
                            <Text size={8} weight={"regular"} style={{color: AppStyles.base_color_10}}>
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
                <ScrollView style={style.main}>
                    <View style={{marginTop: 20}}>
                        <Text size={3} weight={"light"} style={style.headers}>PROFILE</Text>
                        {
                            ConfigProfile.map((data, index) => {
                                return (<Profile_OptionItem isToggle={false} icon={data.icon} label={data.label}
                                                            onPress={data.action}/>)
                            })
                        }
                    </View>

                    <View style={{marginVertical: 10}}>
                        <Text size={3} weight={"light"} style={style.headers}>PRIVACY</Text>
                        {
                            configPrivacy.map((data, index) => {
                                return (
                                    <Profile_OptionItem icon={data.icon} isToggle={data.isToggle}
                                                        toggleValue={data.value} label={data.label}
                                                        onPress={data.action}/>
                                )
                            })
                        }
                    </View>

                    <View style={{marginVertical: 10}}>
                        <Text size={3} weight={"light"} style={style.headers}>SECURITY</Text>
                        {configSecurity.map((data, index) => {
                            return (
                                <Profile_OptionItem icon={data.icon} isToggle={data.isToggle === true}
                                                    toggleValue={data.value} label={data.label}
                                                    onPress={data.action} subLabel={data.subText}/>
                            )
                        })}
                    </View>
                </ScrollView>
            </View>
            <Modal visible={showAuth} animationType={'slide'}>
                <CustomToast>
                    <Profile_ChangeBiometricStatus_Passcode/>
                </CustomToast>
            </Modal>
            {showQR && <QRModal close={QRToggle} userName={'Ali Bashiti'}/>}
        </>
    );
};


export default Profile;
