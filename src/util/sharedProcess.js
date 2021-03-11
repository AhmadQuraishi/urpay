// @flow

import AsyncStorage from '@react-native-community/async-storage';
import messaging from '@react-native-firebase/messaging';
import {RootReducer} from '../../App';
import API from '../api';
import {Util} from './index';
import {SetToast} from '../redux/redux.actions/setToast';
import SetUserDetails from '../redux/redux.actions/setUserDetails';
import {LOGIN_STATUS, SetLoginStatus} from '../redux/redux.actions/setLoginStatus';
import type {GetConsumerDetailsResType} from '../api/consumerMng.types';
import type {WalletManageResType} from '../api/walletMng.types';
import {request} from 'react-native-permissions';
import {SetLoginProcessDataAction} from '../redux/redux.actions/loginProcessActions';
import Contacts from 'react-native-contacts';
import _ from 'lodash';
import {SetContactsListAction} from '../redux/redux.actions/setContactsList';
import Env from '../../env';
import SetNotificationsCounter from '../redux/redux.actions/setNotificationsCounter';
import type {ReducerTypes} from '../redux/redux.reducers';
import type {UserDetailsType} from '../redux/types';

class SharedProcess {

    async SaveLoggedInUserInLocalStorage(data: { securityToken: string, refreshSecurityToken: string, deviceToken: string, refreshDeviceToken: string, isLoggedIn: string, userName: { en: string, ar: string }, consumerId: string, walletId: string, profilePic: string, poiNumber: string, mobile: string }): Promise<any> {
        const requestList = [];

        if (data.deviceToken) {
            requestList.push(AsyncStorage.setItem(Util.Constants.ASYNC_STORAGE_KEYS.DEVICE_TOKEN, data.deviceToken));
        }
        if (data.refreshDeviceToken) {
            requestList.push(AsyncStorage.setItem(Util.Constants.ASYNC_STORAGE_KEYS.REFRESH_DEVICE_TOKEN, data.refreshDeviceToken));
        }
        if (typeof data.isLoggedIn === 'boolean') {
            const isLoggedIn = data.isLoggedIn === true ? 'true' : 'false';
            requestList.push(AsyncStorage.setItem(Util.Constants.ASYNC_STORAGE_KEYS.IS_LOGGED_IN, isLoggedIn));
        }
        if (data.userName) {
            requestList.push(AsyncStorage.setItem(Util.Constants.ASYNC_STORAGE_KEYS.NAME, JSON.stringify(data.userName)));
        }
        if (data.consumerId) {
            requestList.push(AsyncStorage.setItem(Util.Constants.ASYNC_STORAGE_KEYS.CONSUMER_ID, data.consumerId));
        }

        if (data.profilePic) {
            requestList.push(AsyncStorage.setItem(Util.Constants.ASYNC_STORAGE_KEYS.IMG, data.profilePic));
        }

        if (data.walletId) {
            requestList.push(AsyncStorage.setItem(Util.Constants.ASYNC_STORAGE_KEYS.WALLET_ID, data.walletId));
        }
        if (data.poiNumber) {
            requestList.push(AsyncStorage.setItem(Util.Constants.ASYNC_STORAGE_KEYS.POI, data.poiNumber));
        }
        if (data.mobile) {
            requestList.push(AsyncStorage.setItem(Util.Constants.ASYNC_STORAGE_KEYS.MOBILE, data.mobile));

        }


        await Promise.all(requestList);
        return Promise.resolve();
    }

    async LoginProcess(req: { passcode: string, lang: string, otpToken?: string, mobileNum?: string, poiNum?: string }): Promise<UserDetailsType> {
        return new Promise(async (resolve, reject) => {
            let mobile;
            try {
                if (req.mobileNum) {
                    //BE did a change for the login and we are not going to call the login with mobile number
                    var response = await API.API_Calls.Authentication.login({
                        passCode: req.passcode,
                        poiNum: req.poiNum,
                        mobileNumber: req.mobileNum,
                        otpToken: req.otpToken,
                    });
                } else {
                    //since we have the device id we are going to call the login with passcode only.
                    var response = await API.API_Calls.Authentication.login({passCode: req.passcode});
                }

                if (response.withError === true) {
                    RootReducer.dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                    reject(response);
                    return;
                } else {
                    //set session token and userDetails in the header
                    API.setHeaderData({
                        securityToken: response.body.securityToken,
                        principleId: response.body.principleId,
                        principleType: response.body.principleType,
                        sessionId: response.body.sessionId,
                    });
                    //set user details that coming from login api
                    mobile = response.body.mobileNumber;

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
                            tier: wallet.tier,
                        })),
                    }));
                }
            } catch (e) {
                RootReducer.dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
                reject(e);
                return;
            }

            try {
                const FCMToken = await messaging().getToken();
                if (FCMToken) {
                    try {
                        await API.API_Calls.Notifications.notificationTokenManage({pushNotificationToken: FCMToken});
                    } catch (e) {
                        console.log(e);
                    }
                }
                const [consumerDetails, walletDetails, tierDetails] = await Promise.all([
                    API.API_Calls.ConsumerMng.getConsumerDetails({consumerId: response.body.consumerId}),
                    API.API_Calls.WalletManage.getWalletDts({walletId: response.body.wallets[0].id}),
                    API.API_Calls.WalletManage.getTierDetails({tierId: response.body.wallets[0].tier}),
                ]);
                //get notifications counter
                this.GetNotificationsCounter(response.body.wallets[0].id);

                let userDetails;
                if (consumerDetails.withError === true) {
                    RootReducer.dispatch(SetToast(API.getErrorMessage(consumerDetails.errorCode), 'danger'));
                    reject(consumerDetails);
                    return;
                } else if (walletDetails.withError === true) {
                    RootReducer.dispatch(SetToast(API.getErrorMessage(walletDetails.errorCode), 'danger'));
                    reject(walletDetails);
                    return;
                } else {
                    console.log("here is your respnse",consumerDetails.body);
                    userDetails =
                        {
                            consumerName: {en: consumerDetails.body.name.en, ar: consumerDetails.body.name.ar},
                            consumerFirstName: {
                                en: consumerDetails.body.firstName.en,
                                ar: consumerDetails.body.firstName.ar,
                            },
                            status: consumerDetails.body.status,
                            consumerStatus: consumerDetails.body.status,
                            showingNameBasedOnLang: req.lang === 'en' ? consumerDetails.body.name.en : consumerDetails.body.name.ar,
                            showingFirstNameBasedOnLang: req.lang === 'en' ? consumerDetails.body.firstName.en : consumerDetails.body.firstName.ar,
                            showProfilePic: consumerDetails.body.showProfilePic,
                            poiNumber: consumerDetails.body.poiNumber,
                            allowPromotions: consumerDetails.body.allowPromotions,
                            allowQRCodePaymentBeforeLogin: consumerDetails.body.allowQRCodePaymentBeforeLogin,
                            incomeRange: consumerDetails.body.incomeRange,
                            email: consumerDetails.body.email,
                            isIdExpired: consumerDetails.body.isIdExpired,
                            jobCategory: consumerDetails.body.jobCategory,
                            profilePic: consumerDetails.body.profilePic,
                            showName: consumerDetails.body.showName,
                            availableBalance: walletDetails.body.availableBalance,
                            virtualIBAN: walletDetails.body.virtualIBAN,
                            tierDetails: tierDetails.body,
                        };
                    RootReducer.dispatch(SetUserDetails(userDetails));

                    //store security key , device token & set IsDeviceLoggedIn as true in async storage
                    RootReducer.dispatch(SetLoginProcessDataAction({
                        securityToken: response.body.securityToken,
                        refreshSecurityToken: response.body.refreshSecurityToken,
                    }));
                    await this.SaveLoggedInUserInLocalStorage({
                        isLoggedIn: true,
                        profilePic: consumerDetails.body.profilePic ? consumerDetails.body.profilePic : null,
                        userName: {
                            ar: consumerDetails.body.firstName.ar,
                            en: consumerDetails.body.firstName.en,
                        },
                        consumerId: response.body.consumerId,
                        walletId: response.body.wallets[0].id,
                        mobile: mobile,
                        poiNumber: consumerDetails.body.poiNumber,
                    });

                    //navigate to
                    const {UserDetails} = RootReducer.getState();
                    resolve(userDetails);

                    const isAuthorized = await Util.Functions.CheckContactsPermission(false);
                    if (isAuthorized) {
                        this.GetContactsList();
                    }
                }
            } catch (e) {
                RootReducer.dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
                reject(e);
                return;
            }
        });
    }

    async GetConsumerDetails(consumerId: string,withTier:boolean=false) {
        let consumerDetails
        return new Promise(async(resolve,reject)=>{
        try {
             consumerDetails = await API.API_Calls.ConsumerMng.getConsumerDetails({consumerId: consumerId});
            if (consumerDetails.withError === true) {
                RootReducer.dispatch(SetToast(API.getErrorMessage(consumerDetails.errorCode), 'danger'));
                return reject();
            }
        } catch (e) {
            return reject(e);
        }
        try{
            if(withTier){
                   await this.GetTierDetails(consumerDetails.body.wallets[0].tier)
            }
        }
        catch(e){
            return reject(e);

        }


            RootReducer.dispatch(SetUserDetails({
                consumerName: {en: consumerDetails.body.name.en, ar: consumerDetails.body.name.ar},
                consumerFirstName: {
                    en: consumerDetails.body.firstName.en,
                    ar: consumerDetails.body.firstName.ar,
                },
                consumerStatus: consumerDetails.body.status,
                status: consumerDetails.body.status,
                showProfilePic: consumerDetails.body.showProfilePic,
                allowPromotions: consumerDetails.body.allowPromotions,
                allowQRCodePaymentBeforeLogin: consumerDetails.body.allowQRCodePaymentBeforeLogin,
                incomeRange: consumerDetails.body.incomeRange,
                email: consumerDetails.body.email,
                isIdExpired: consumerDetails.body.isIdExpired,
                jobCategory: consumerDetails.body.jobCategory,
                profilePic: consumerDetails.body.profilePic,
                showName: consumerDetails.body.showName,
                wallets: consumerDetails.body.wallets.map(wallet => ({
                    type: wallet.type,
                    id: wallet.walletNum,
                    tier: wallet.tierId,
                    walletNum: wallet.walletNum,
                })),
            }));

            return resolve()
        }) }

    async GetWalletDetails(walletID: string) {
        return new Promise(async (resolve, reject) => {
            try {
                const response = await API.API_Calls.WalletManage.getWalletDts({walletId: walletID});
                if (response.withError === true) {
                    reject(response);
                    response.body.availableBalance;
                    response.body.virtualIBAN;
                } else {
                    RootReducer.dispatch(SetUserDetails({
                        availableBalance: response.body.availableBalance,
                    }));
                }
                resolve();
            } catch (e) {
                reject(e);
            }
        });
    }

    async GetTierDetails(tierId: string) {
        return new Promise(async (resolve, reject) => {
            try {
                const response = await API.API_Calls.WalletManage.getTierDetails({tierId: tierId});
                if (response.withError === true) {
                    reject(response);
                } else {
                    RootReducer.dispatch(SetUserDetails({
                        tierDetails: response.body,
                    }));
                    resolve();
                }
            } catch (e) {
                reject(e);
            }
        });
    }


    /**
     * Get Contacts List and save them in the reducer
     * @returns {Promise<void>}
     */
    GetContactsList = async () => {
        return new Promise(async (resolve, reject) => {
            let finalContacts = [];

            let contactsList = [];
            try {
                contactsList = await Contacts.getAll();
            } catch (e) {
                console.log(e);
            }

            for (let x = 0; x < contactsList.length; x++) {
                const contact = contactsList[x];
                if (contact.givenName === '') {
                    continue;
                }
                for (let y = 0; y < contact.phoneNumbers.length; y++) {
                    let phone = contact.phoneNumbers[y];
                    phone.number = phone.number.replace(/\s/g, '');
                    const index = y;
                    const allowedMobilesReg = new RegExp('^\\+9665[0-9]{8}$|^9665[0-9]{8}$|^009665[0-9]{8}$|^05[0-9]{8}$');

                    if (allowedMobilesReg.test(phone.number) === false) {
                        continue;
                    }


                    //handle all cases for mobile number to convert them to +9665 format
                    if (new RegExp('^9665[0-9]*').test(phone.number)) {
                        phone.number = '+' + phone.number;
                    } else if (new RegExp('^009665[0-9]*').test(phone.number)) {
                        phone.number = '+' + phone.number.substring(2);
                    } else if (new RegExp('^05[0-9]*').test(phone.number)) {
                        phone.number = '+966' + phone.number.substring(1);
                    }
                    //========================================================================

                    const middleName = contact.middleName ? contact.middleName[0] : '';
                    const letterThum = `${contact.givenName[0]} ${contact.familyName[0]}`;
                    const fullName = [contact.givenName];
                    if (contact.middleName) {
                        fullName.push(contact.middleName);
                    }
                    if (contact.familyName) {
                        fullName.push(contact.familyName);
                    }

                    finalContacts.push({
                        id: `${contact.recordID}-${index + 1}`,
                        firstName: contact.givenName,
                        lastName: contact.familyName,
                        middleName: middleName,
                        fullName: fullName.join(' '),
                        mobile: phone.number,
                        mobileLabel: phone.label,
                        email: contact.emailAddresses,
                        img: contact.thumbnailPath,
                        letterThum: letterThum,
                    });
                }
            }

            //get all mobile numbers from contacts
            const mobilesNumber = finalContacts.map(x => x.mobile);
            //get urPay mobile stored locally
            let localURPayMobiles = await AsyncStorage.getItem(Util.Constants.ASYNC_STORAGE_KEYS.URPAY_CONTACTS_MOBILE);
            /*parse it to javascript array it will return Array<string>; ['+966....',...]
            * if there is no localMobiles will return empty array*/
            if (localURPayMobiles) {
                localURPayMobiles = JSON.parse(localURPayMobiles);
            } else {
                localURPayMobiles = [];
            }

            let finalURPayContactsList = localURPayMobiles;
            try {
                const diffList = _.filter(mobilesNumber, x => localURPayMobiles.indexOf(x) === -1);

                //do multiple calls to get the list
                const callsList = [];
                //get how many calls we have to do
                const maxNum: number = Env.contactsSearchAPIMaxLength;
                const list = diffList.length / maxNum;
                //mac a copy of the contacts list
                const allContacts = [...diffList];
                for (let x = 0; x < list; x++) {
                    const contactsToSend = allContacts.splice(0, maxNum);
                    callsList.push(API.API_Calls.General.consumerContactsFilter({mobileContacts: contactsToSend}));
                }

                const responses = await Promise.all(callsList);
                for (let x = 0; x < list; x++) {
                    if (responses[x].withError === false) {
                        finalURPayContactsList = _.concat(responses[x].body.activeMobileContacts, finalURPayContactsList);
                    }
                }
            } catch (e) {
                console.log(e);
            }
            //sort by full Name
            finalContacts = _.uniqBy(finalContacts, (x) => (x.mobile));
            const result = _.sortBy(finalContacts, (x) => {
                //add isURPay flag
                x.isURPay = finalURPayContactsList.indexOf(x.mobile) > -1;
                return x.fullName;
            });
            RootReducer.dispatch(SetContactsListAction(result));
            resolve();
        });

    };

    IsARBVerification = async (consumerId: string) => {
        return new Promise(async (resolve) => {
            try {
                const response = await API.API_Calls.Authentication.initiateARBConsumerVerification({
                    consumerId: consumerId,
                });
                // response.body.
                if (response.withError === true) {
                    resolve(false);
                    return;
                } else {
                    if (response.body.isVerified === true) {
                        await Promise.all([
                            this.GetConsumerDetails(consumerId),
                            this.GetTierDetails(Util.Constants.TIERS_LIST.C),
                        ]);
                        resolve(true);
                    } else {
                        resolve(false);
                    }
                }
            } catch (e) {
                console.log(e);
                resolve(false);
            }
        });


    };

    GetNotificationsCounter = async (walletId: string) => {
        try {
            let id = walletId;
            if (!id) {
                const state: ReducerTypes = RootReducer.getState();
                id = state.UserDetails.wallets[0].id;
            }
            const response = await API.API_Calls.Notifications.notificationRetained({
                notificationMethod: 'INBOX',
                offset: 0,
                limit: 10,
                // includeReadMessages: false,
                // includeDeletedMessages: false,
                relationType: API.CONSTANTS.NOTIFICATION_RELATION_TYPES.WALLET_NUM,
                relationValue: id,
                includeDeletedMessages: 'N',
                includeReadMessages: 'N',
            });
            if (response.withError === false) {
                RootReducer.dispatch(SetNotificationsCounter(response.body.transactionsCountDetails.recordsCount));
            }
        } catch (e) {
            console.log(e);
        }
    };
}

module.exports = new SharedProcess();
