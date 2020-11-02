// @flow

import API from "../api";
import AsyncStorage from "@react-native-community/async-storage";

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
}

module.exports = new SharedProcess()
