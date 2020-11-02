import AsyncStorage from "@react-native-community/async-storage";
import {Util} from "../../util";
import Keychain from "react-native-keychain";
import {LOGIN_STATUS} from "../../redux.actions/setLoginStatus";
import API from "../../api";
import SetUserDetails from "../../redux.actions/setUserDetails";

export async function _OnSubmit_Login(route, passcode) {
    //modal open from login page.
    try {
        let mobile;
        if (route.name === 'LoginWithCamera') {
            mobile = await AsyncStorage.getItem('mobile');
        } else {
            mobile = route.params.mobile;
        }

        const walletDts = await Util.Functions.LoginProcess(mobile, passcode);
        if (walletDts.biometricEnabled === true) {
            await Keychain.setGenericPassword(mobile, passcode, {
                accessControl: Keychain.ACCESS_CONTROL.BIOMETRY_ANY,
                accessible: Keychain.ACCESSIBLE.ALWAYS_THIS_DEVICE_ONLY
            });
        } else {
            await Keychain.setGenericPassword(mobile, passcode);
        }
        return Promise.resolve(walletDts);
    } catch (e) {
        console.log(e);
        return Promise.reject(e);
    }
}


export async function _OnSubmit_EnableBio(mobile, passcode, userDetails) {
    try {
        await API.API_Calls.Login(mobile, passcode);
        let bioNewStatus;
        if (userDetails.biometricEnabled === true) {
            bioNewStatus = "N";
            await Util.Functions.ResetBio();
            await AsyncStorage.setItem('bio', 'disabled');
        } else {
            bioNewStatus = "Y"
            await Util.Functions.EnabledBio(mobile, passcode);
            await AsyncStorage.setItem('bio', 'enabled');
        }
        await API.API_Calls.WalletManage(mobile, passcode, userDetails.poiNumber, "EN", userDetails.walletNumber, {bioEnabled: bioNewStatus}, "update");
        const userDts = await API.API_Calls.GetWalletDts(mobile,null, "full");
        console.log('Updaet BIO =============\n',userDts,"\n===========");
        return Promise.resolve(userDts);
    } catch (e) {
        return Promise.reject(e);
    }
}


export async function _OnSubmit_Registration(route, confirmPasscode): Promise<{ matched: boolean, walletDts: Object }> {
    const {passcode, mobile, id} = route.params;
    if (passcode !== confirmPasscode) {
        return Promise.resolve({matched: false});
    } else {
        try {
            //initiate mode
            const response = await API.API_Calls.WalletManage(mobile, passcode, id, 'EN', "", {}, 'init');
            //confirm mode
            await API.API_Calls.WalletManage(mobile, passcode, id, 'EN', response.walletNumber, {}, 'confirm');

            const walletDts = await Util.Functions.LoginProcess(mobile, passcode);
            await Keychain.setGenericPassword(mobile, passcode);
            await AsyncStorage.setItem("bio", "disabled");
            return Promise.resolve({matched: true, walletDts: walletDts});
        } catch (e) {
            return Promise.reject(e);
        }
    }
}
