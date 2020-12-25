// @flow

import AsyncStorage from "@react-native-community/async-storage";
import {RootReducer} from '../../App';
import API from '../api';
import {Util} from "./index";
import {SetToast} from "../redux/redux.actions/setToast";
import SetUserDetails from "../redux/redux.actions/setUserDetails";
import {LOGIN_STATUS, SetLoginStatus} from "../redux/redux.actions/setLoginStatus";
import type {GetConsumerDetailsResType} from "../api/consumerMng.types";
import type {WalletManageResType} from "../api/walletMng.types";

class SharedProcess {

    async SaveLoggedInUserInLocalStorage(securityToken: string, deviceToken: string, isLoggedIn: string, userName: { en: string, ar: string }, consumerId: string): Promise<any> {
        await Promise.all([
            AsyncStorage.setItem(Util.Constants.ASYNC_STORAGE_KEYS.NAME, JSON.stringify(userName)),
            AsyncStorage.setItem(Util.Constants.ASYNC_STORAGE_KEYS.SECURITY_TOKEN, securityToken),
            AsyncStorage.setItem(Util.Constants.ASYNC_STORAGE_KEYS.DEVICE_TOKEN, deviceToken),
            AsyncStorage.setItem(Util.Constants.ASYNC_STORAGE_KEYS.IS_LOGGED_IN, isLoggedIn),
            AsyncStorage.setItem(Util.Constants.ASYNC_STORAGE_KEYS.CONSUMER_ID, consumerId)
        ]);
        return Promise.resolve();
    }

    async LoginProcess(req: { passcode: string, lang: string, otpToken?: string, mobileNum?: string, poiNum?: string }): Promise<{ deviceId: string }> {
        return new Promise(async (resolve, reject) => {
            try {
                if (req.mobileNum) {
                    var response = await API.API_Calls.Authentication.login({
                        passCode: req.passcode,
                        poiNum: req.poiNum,
                        mobileNumber: req.mobileNum,
                        otpToken: req.otpToken,
                    });
                } else {
                    var response = await API.API_Calls.Authentication.login({passCode: req.passcode});
                }

                if (response.withError === true) {
                    RootReducer.dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                    reject(response);
                    return;
                } else {
                    RootReducer.dispatch(SetUserDetails({
                        consumerId: response.body.consumerId,
                        userId: response.body.userId,
                        mobile: response.body.mobileNumber,
                        kycStatus: response.body.kycStatus,
                        kycDate: response.body.kycDate,
                        IdValidationStatus: response.body.idValidationStatus,
                        IdExpiryStatus: response.body.idExpiryStatus,
                        consumerStatus: response.body.consumerStatus,
                        consumerName: response.body.consumerName,
                        wallets: response.body.wallets.map(wallet => ({
                            id: wallet.id,
                            type: wallet.type,
                            tier: wallet.tier
                        }))
                    }))
                }
            } catch (e) {
                RootReducer.dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
                reject(e);
                return;
            }

            try {
                const [consumerDetails, walletDetails] = await Promise.all([
                    API.API_Calls.ConsumerMng.getConsumerDetails({consumerId: response.body.consumerId}),
                    API.API_Calls.WalletManage.getWalletDts({walletId: response.body.wallets[0].id})
                ])

                if (consumerDetails.withError === true) {
                    RootReducer.dispatch(SetToast(API.getErrorMessage(consumerDetails.errorCode), "danger"));
                    reject(consumerDetails);
                    return;
                } else if (walletDetails.withError === true) {
                    RootReducer.dispatch(SetToast(API.getErrorMessage(walletDetails.errorCode), "danger"));
                    reject(walletDetails);
                    return;
                } else {
                    RootReducer.dispatch(SetUserDetails({
                        consumerName: {en: consumerDetails.body.name.en, ar: consumerDetails.body.name.ar},
                        showingNameBasedOnLang: req.lang === 'en' ? consumerDetails.body.name.en : consumerDetails.body.name.ar,
                        showProfilePic: consumerDetails.body.showProfilePic,
                        allowPromotions: consumerDetails.body.allowPromotions,
                        allowQRCodePaymentBeforeLogin: consumerDetails.body.allowQRCodePaymentBeforeLogin,
                        incomeRange: consumerDetails.body.incomeRange,
                        email: consumerDetails.body.email,
                        isIdExpired: consumerDetails.body.isIdExpired,
                        jobCategory: consumerDetails.body.jobCategory,
                        profilePic: consumerDetails.body.profilePic,
                        showName: consumerDetails.body.showName,
                        availableBalance: walletDetails.body.availableBalance
                    }))

                    //store security key , device token & set IsDeviceLoggedIn as true in async storage
                    await this.SaveLoggedInUserInLocalStorage(response.body.securityToken, response.body.deviceToken, 'true', {
                        ar: consumerDetails.body.name.ar,
                        en: consumerDetails.body.name.en
                    }, response.body.consumerId);

                    //navigate to
                    const {UserDetails} = RootReducer.getState();
                    resolve({deviceId: response.body.deviceToken});
                }
            } catch (e) {
                RootReducer.dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
                reject(e);
                return;
            }
        })
    }

    async GetConsumerDetails(consumerId: string) {
        try {
            const consumerDetails = await API.API_Calls.ConsumerMng.getConsumerDetails({consumerId: consumerId});
            if (consumerDetails.withError === true) {
                RootReducer.dispatch(SetToast(API.getErrorMessage(consumerDetails.errorCode), "danger"));
                return Promise.reject();
            } else {
                RootReducer.dispatch(SetUserDetails({
                    consumerName: {en: consumerDetails.body.name.en, ar: consumerDetails.body.name.ar},
                    showProfilePic: consumerDetails.body.showProfilePic,
                    allowPromotions: consumerDetails.body.allowPromotions,
                    allowQRCodePaymentBeforeLogin: consumerDetails.body.allowQRCodePaymentBeforeLogin,
                    incomeRange: consumerDetails.body.incomeRange,
                    email: consumerDetails.body.email,
                    isIdExpired: consumerDetails.body.isIdExpired,
                    jobCategory: consumerDetails.body.jobCategory,
                    profilePic: consumerDetails.body.profilePic,
                    showName: consumerDetails.body.showName,
                }))
            }
        } catch (e) {
            return Promise.reject(e);
        }
    }
}

module.exports = new SharedProcess()
