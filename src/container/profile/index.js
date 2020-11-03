import React, {useState} from 'react';
import {Image, Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import Title from '../../components/Typogrphy/Title';
import Icon from '../../components/Icons';
import Switcher from '../../components/Switcher';
import {AppStyles} from '../../App.style';
import {AppHeader} from "../../components/AppHeader";
import {Util} from "../../util";
import {useSelector} from "react-redux";
import CustomToast from "../../components/customToast";
import {Profile_ChangeBiometricStatus_Passcode} from "../profile.changeBiometricStatus.passcode";

const Profile = (props) => {
    const {navigation} = props;
    const {UserDetails} = useSelector(state => state);

    const [location, setLocation] = useState(false);
    const [notifications, setNotification] = useState(false);
    const [isBioEnabled, setIsBioEnabled] = useState(false);
    const [showAuth, setShowAuth] = useState(false);

    React.useEffect(() => {
        setIsBioEnabled(UserDetails.biometricEnabled);
    }, [UserDetails.biometricEnabled]);


    const toggleBio = React.useCallback(async () => {
        setShowAuth(!showAuth);
    }, [showAuth])

    const ConfigProfile = [
        {
            label: 'Personal Information',
            icon: 'Profile',
            action: () => navigation.navigate('KYC'),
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
            action: (value) => setLocation(value),
            value: location,
        },
        {
            label: 'Notification',
            icon: 'Notification2',
            action: (value) => setNotification(value),
            value: notifications,
        },
    ];

    const configSecurity = [
        {
            label: 'Fingerprint Authentication',
            subText: null,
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
    ];


    const goBack = React.useCallback(() => {
        props.navigation.goBack();
    }, []);
    return (
        <>
            <AppHeader headerText={'Profile'} leftIcon={{icon: "Back", action: goBack}}/>
            <View style={{backgroundColor: AppStyles.header_bg_color_1, flex: 1}}>
                <View style={style.header}>
                    <Image
                        source={{
                            uri:
                                'https://icon-library.com/images/anonymous-avatar-icon/anonymous-avatar-icon-25.jpg',
                        }}
                        style={[style.imgstyle]}
                    />
                    <Title
                        style={{color: AppStyles.font_white, marginTop: 10}}
                        text={'Ali Bashiti'}
                    />
                    <View style={{position: 'absolute', right: 22, top: 88}}>
                        <Icon
                            name="MyQR2"
                            fill={'#fff'}
                            height={30}
                            width={30}/>
                    </View>
                </View>
                <ScrollView style={style.main}>
                    <View style={{marginTop: 20}}>
                        <Text style={style.headers}>PROFILE</Text>
                        {ConfigProfile.map((data, index) => {
                            return (
                                <View key={index} style={style.row}>
                                    <Icon
                                        style={{marginRight: 20}}
                                        name={data.icon}
                                        width={20}
                                        height={20}
                                        fill={AppStyles.icon_color_2}
                                    />
                                    <TouchableOpacity
                                        style={[style.txtContianer]}
                                        onPress={data.action}>
                                        <Text style={[style.label, {marginBottom: 10}]}>{data.label}</Text>
                                        <View style={{marginRight: 25}}>
                                            <Icon
                                                name={'Next'}
                                                width={15}
                                                height={15}
                                                fill={AppStyles.icon_color_3}
                                            />
                                        </View>
                                    </TouchableOpacity>
                                </View>
                            );
                        })}
                    </View>

                    <View style={{marginVertical: 10}}>
                        <Text style={style.headers}>PRIVACY</Text>
                        {configPrivacy.map((data, index) => {
                            return (
                                <View key={index} style={style.row}>
                                    <Icon
                                        name={data.icon}
                                        width={20}
                                        height={20}
                                        fill={AppStyles.icon_color_2}
                                    />
                                    <View style={style.txtContianer}>
                                        <Text style={[style.label, {marginBottom: 10}]}>{data.label}</Text>
                                        <Switcher
                                            value={data.value}
                                            upperFunction={data.action}
                                            style={{marginRight: 25}}
                                        />
                                    </View>
                                </View>
                            );
                        })}
                    </View>

                    <View style={{marginVertical: 10}}>
                        <Text style={style.headers}>SECURITY</Text>
                        {configSecurity.map((data, index) => {
                            return (
                                <View key={index} style={style.row}>
                                    <Icon
                                        style={{marginRight: 10}}
                                        name={data.icon}
                                        width={20}
                                        height={20}
                                        fill={AppStyles.icon_color_2}
                                    />
                                    <View style={style.txtContianer}>
                                        <View style={{marginBottom: 10}}>
                                            <Text style={style.label}>{data.label}</Text>
                                            {data.subText && <Text style={{fontSize: 12, color: AppStyles.font_light}}>
                                                {data.subText}
                                            </Text>}
                                        </View>
                                        <Switcher
                                            value={data.value}
                                            upperFunction={data.action}
                                            style={{marginRight: 25}}/>
                                    </View>
                                </View>
                            );
                        })}
                    </View>
                </ScrollView>
            </View>
            <Modal visible={showAuth} animationType={'slide'}>
                <CustomToast>
                    <Profile_ChangeBiometricStatus_Passcode/>
                </CustomToast>
            </Modal>
        </>
    );
};

const style = StyleSheet.create({
    header: {
        alignItems: 'center',
        minHeight: '20%',
        marginTop: 20,
        backgroundColor: AppStyles.header_bg_color_1,
    },
    row: {
        flexDirection: 'row',
        height: 60,
        alignItems: 'center',
    },
    imgstyle: {
        borderRadius: 40,
        width: 80,
        height: 80,
    },
    main: {
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        paddingLeft: 25,
        backgroundColor: '#fff',
        flex: 1
    },
    headers: {
        color: AppStyles.font_light,
        fontSize: Util.Functions.FontSize(12),
        fontWeight: "500"
    },
    label: {
        color: AppStyles.font_dark
    },
    txtContianer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        flex: 1,
        borderBottomColor: AppStyles.border_light,
        borderBottomWidth: 0.5,
        height: 40,
        marginLeft: 10
    },
});
export default Profile;
