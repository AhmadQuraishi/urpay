// @flow

import API from "../api";
import AsyncStorage from "@react-native-community/async-storage";
import {Util} from "./index";

class SharedProcess {

    /**
     * call login API and wallet details and set localStorage and return the wallet details.
     * @param mobile
     * @param passcode
     * @returns {Promise<R>}
     * @constructor
     */
    LoginProcess(mobile: string, passcode: string): * {
        return new Promise(async (resolve, reject) => {
            try {
                const response = await API.API_Calls.Login(mobile, passcode);
                const walletDts = await API.API_Calls.GetWalletDts(mobile, null, 'full');

                const userName = walletDts.firstName ? walletDts.firstName : "Hello There!";
                const img = walletDts.profImage ? walletDts.profImage : "";

                await Promise.all([
                    AsyncStorage.setItem('mobile', mobile),
                    AsyncStorage.setItem('name', userName),
                    AsyncStorage.setItem('img', img),
                ])
                resolve(walletDts);
            } catch (e) {
                reject(e);
            }
        })
    }

    async SaveLoggedInUserInLocalStorage(securityToken: string, deviceToken: string, isLoggedIn: string): Promise<any> {
        await Promise.all([
            AsyncStorage.setItem(Util.Constants.ASYNC_STORAGE_KEYS.SECURITY_TOKEN, securityToken),
            AsyncStorage.setItem(Util.Constants.ASYNC_STORAGE_KEYS.DEVICE_TOKEN, deviceToken),
            AsyncStorage.setItem(Util.Constants.ASYNC_STORAGE_KEYS.IS_LOGGED_IN, isLoggedIn)
        ]);
        return Promise.resolve();
    }
}

module.exports = new SharedProcess()
