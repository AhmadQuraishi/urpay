// @flow
import * as React from 'react';
import {ScrollView, View} from 'react-native';
import * as Keychain from 'react-native-keychain';
import AsyncStorage from "@react-native-community/async-storage";
import style from './style';
import API from '../../api';
import {AppHeader} from "../../components/AppHeader";
import Icon from "../../components/Icons";
import Text from "../../components/Text";
import StandardButton from "../../components/Button";
import {useDispatch, useSelector} from "react-redux";
import {SetToast} from "../../redux/redux.actions/setToast";
import SetUserDetails from "../../redux/redux.actions/setUserDetails";


type Props = {};
export const EnableBiometrics = (props: Props) => {
    const dispatch = useDispatch();
    const {UserDetails} = useSelector(state => state);
    const skip = React.useCallback(async () => {
        try {
            props.navigation.push('EnableNotification');
        } catch (e) {
            console.log(e);
        }
    }, []);

    const enableBio = React.useCallback(async () => {
        //enable bio
        try {
            const cred = await Keychain.getGenericPassword();
            if (cred) {
                await Keychain.setGenericPassword(cred.username, cred.password, {
                    accessControl: Keychain.ACCESS_CONTROL.BIOMETRY_ANY,
                    accessible: Keychain.ACCESSIBLE.ALWAYS_THIS_DEVICE_ONLY
                });
                await AsyncStorage.setItem("bio", "enabled");
                // await API.API_Calls.WalletManage(cred.username, cred.password, UserDetails.poiNumber, "EN", UserDetails.walletNumber, {bioEnabled: "Y"}, "update");
                // const userDts = await API.API_Calls.GetWalletDts(cred.username, null, 'full');
                dispatch(SetUserDetails(userDts));
                props.navigation.push('EnableNotification');
            } else {
                dispatch(SetToast('We are not able to read your credentials from keychain', 'danger'));
            }
        } catch (e) {

        }
    }, []);
    return (
        <>
            <AppHeader rightIcon={[{icon: 'Skip', action: skip, type: 'text'}]} headerText={""}/>
            <View style={style.mainContainer}>
                <ScrollView alwaysBounceVertical={false} contentContainerStyle={{alignItems: 'center'}}>
                    <View style={style.animationContainer}>
                        <Icon name={'Animation_Fingerprint'}/>
                    </View>
                    <View style={{width: '80%', alignItems: 'center'}}>
                        <Text style={style.bigText}>
                            Enable Biometrics{"\n"}
                            <Text>(Face ID / Fingerprint)</Text>
                        </Text>
                        <Text style={style.smallText}>
                            Set your biometrics for easier future login
                        </Text>

                        <StandardButton label={'Enable'} loading={false} action={enableBio} style={style.enableButt}/>
                    </View>
                </ScrollView>
            </View>
        </>
    );
};
