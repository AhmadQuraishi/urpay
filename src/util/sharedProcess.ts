import moment from 'moment';
import Contacts from 'react-native-contacts';
import { initFhp, loginFhp, setSessionId } from 'urpay/utils/fhp';

import { Dynatrace } from '@dynatrace/react-native-plugin';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  getCrashlytics,
  setUserId as crashlyticsSetUserId,
} from '@react-native-firebase/crashlytics';
import messaging from '@react-native-firebase/messaging';
import _ from 'lodash';

import { RootReducer } from '../../App';
import Env from '../../env';
import API from '../api';
import { crashlyticsLogs, crashlyticsRecordError, Util } from './index';

import { getInviteFriendLink } from 'src/container/rewards/hooks/useLink';
import { PublicRoutes } from 'src/routes/RoutesList';
import { mmkvStorage } from 'urpay/hooks';
import {
  ClearReducer,
  LOGIN_STATUS,
  SetContactsListAction,
  setFamilyCount,
  SetFoodPickupCart,
  SetIntContactsList,
  setIsOccasion,
  SetLoginProcessDataAction,
  SetLoginStatus,
  SetNotificationsCounter,
  SetOptimizedAction,
  SetPersonaAction,
  SetRatingFNList,
  SetRules,
  setShowBalance,
  SetThemeAction,
  SetToast,
  setUserAddress,
  SetUserDetails,
  setUserOccupation,
  setUserTierDetails,
  setUserUpgradeConsumerRules,
  setUserWallet,
  setIsPrivacyConsent,
} from 'urpay/redux/redux.actions';
import type {
  LoginResponseType,
  ReducerTypes,
  SaveLoggedInUserInLocalStorageType,
  UserDetailsType,
} from 'urpay/redux/types';
import queryClient from '../Query';
import AppContext, {
  IS_FIRST_TIME,
  JUST_FINISHED_REGISTRATION,
  LOGIN_DATA,
  LOGIN_DOB,
  FIRST_LOGIN_AFTER_REGISTRATION_SKIP_CONSENT,
  PROMOTIONAL_CONSENT_OPTED_IN,
  IS_SESSION_OUT,
  CASH_MOBILE_FILTER,
  OPEN_BANKING_ONBOARDING_SEEN,
} from './AppContext';
import { setLoginData } from 'src/redux/redux.actions/UserDetails/Login.action';
import { resetTheme } from 'src/Theme/util';
import { AppStylesV2 } from 'src/AppV2.style';
import { setUserMobileInCrashlytics } from './FUNC/crashlyticsUtils';
import GameContext from 'src/features/eidAlFitrGame2025/context/GameContext';
import { analytics } from 'src/analytics';
import { setDeliveryAddressHeaders } from 'src/features/marketplace/util';
import {
  isConsentFeatureEnabled,
  getFormatedTimeStamp,
} from './FUNC/consentUtils';
import { getUserPoiNumber } from 'urpay/redux/redux.selectors';
import SadadUtils from 'src/v2/features/sadad/util/functions';
import {
  MOI_BILLERS,
  MOI_MODES,
  MOI_SERVICES,
} from 'src/v2/features/sadadMOI/util';
import { sortBy } from 'lodash';
import MOIUtils from 'src/v2/features/sadadMOI/util/functions';
import { topupUtils } from 'src/v2/features/topUp/utils';
import languageUtil from 'src/util/languageUtil';
import {
  authChat,
  logoutChat,
} from 'src/v2/features/urpayContactsChat/services/firestoreChatAuth';

class SharedProcess {
  async SaveLoggedInUserInLocalStorage(
    data: Partial<SaveLoggedInUserInLocalStorageType>
  ): Promise<any> {
    const requestList: any = [];

    if (data.deviceToken) {
      requestList.push(
        AppContext.put(
          Util.Constants.ASYNC_STORAGE_KEYS.DEVICE_TOKEN,
          { deviceToken: data.deviceToken },
          true
        )
      );
    }
    if (data.refreshDeviceToken) {
      requestList.push(
        AsyncStorage.setItem(
          Util.Constants.ASYNC_STORAGE_KEYS.REFRESH_DEVICE_TOKEN,
          data.refreshDeviceToken
        )
      );
    }
    if (typeof data.isLoggedIn === 'boolean') {
      const isLoggedIn = data.isLoggedIn === true ? 'true' : 'false';
      requestList.push(
        AsyncStorage.setItem(
          Util.Constants.ASYNC_STORAGE_KEYS.IS_LOGGED_IN,
          isLoggedIn
        )
      );
    }
    if (data.userName) {
      requestList.push(
        AppContext.put(
          Util.Constants.ASYNC_STORAGE_KEYS.NAME,
          data.userName,
          true
        )
      );
    }
    if (data.consumerId) {
      requestList.push(
        AppContext.put(
          Util.Constants.ASYNC_STORAGE_KEYS.CONSUMER_ID,
          data.consumerId,
          true
        )
      );
    }

    if (data.profilePic) {
      requestList.push(
        AsyncStorage.setItem(
          Util.Constants.ASYNC_STORAGE_KEYS.IMG,
          data.profilePic
        )
      );
    }

    if (data.walletId) {
      requestList.push(
        AppContext.put(
          Util.Constants.ASYNC_STORAGE_KEYS.WALLET_ID,
          data.walletId,
          true
        )
      );
    }
    if (data.poiNumber) {
      requestList.push(
        AppContext.put(
          Util.Constants.ASYNC_STORAGE_KEYS.POI,
          new String(data.poiNumber),
          true
        )
      );
    }
    if (data.mobile) {
      requestList.push(
        AppContext.put(
          Util.Constants.ASYNC_STORAGE_KEYS.MOBILE,
          { mobile: data.mobile },
          true
        )
      );
    }

    await Promise.all(requestList);
    return Promise.resolve();
  }

  async softLogin(req: {
    passcode: string;
    lang: string;
    otpToken?: string;
    mobileNum?: string;
    poiNum?: string;
    isFirstTime?: boolean;
    persistKeys?: string[];
  }): Promise<unknown> {
    return new Promise(async (resolve, reject) => {
      let loginResponse: LoginResponseType = null;
      try {
        await queryClient.invalidateQueries();
      } catch (e) {
        console.log('queryClient error');
      }
      const callLogin = async (): Promise<LoginResponseType> => {
        crashlyticsLogs('When callLogin start - In SharedProcess.ts');
        return new Promise(async (res, rej) => {
          try {
            AppContext.put(IS_FIRST_TIME, req.isFirstTime === true, true);
            let response;
            if (req.mobileNum) {
              //BE did a change for the login and we are not going to call the login with mobile number
              response = await API.API_Calls.Authentication.login({
                passCode: req.passcode,
                poiNum: req.poiNum,
                mobileNumber: req.mobileNum,
                otpToken: req.otpToken,
                firstLoginFlag: req.isFirstTime === true,
              });
            } else {
              //since we have the device id we are going to call the login with passcode only.
              response = await API.API_Calls.Authentication.login({
                passCode: req.passcode,
                firstLoginFlag: req.isFirstTime === true,
              });
            }

            if (response.withError === true) {
              RootReducer.dispatch(
                SetToast(API.getErrorMessage(response?.errorCode), 'danger')
              );
              crashlyticsLogs('When callLogin Failed - In SharedProcess.ts');
              crashlyticsRecordError(
                new Error(`Login Failed ${response?.errorCode}`)
              );

              rej(response);
              return;
            }

            API.setHeaderData({
              securityToken: response.body.securityToken,
              principleId: response.body.principleId,
              principleType: response.body.principleType,
              sessionId: response.body.sessionId,
            });

            RootReducer.dispatch(
              setUserWallet(
                response.body.wallets.map((wallet) => ({
                  ...wallet,
                  id: wallet.id,
                  type: wallet.type,
                  tier: wallet.tier,
                }))
              )
            );

            RootReducer.dispatch(
              SetUserDetails({
                consumerId: response.body.consumerId,
                userId: response.body.userId,
                mobile: response.body.mobileNumber,
                kycStatus: response.body.kycStatus,
                kycDate: response.body.kycDate,
                IdValidationStatus: response.body.idValidationStatus,
                isIdValidated: response.body.isIdValidated,
                IdExpiryStatus: response.body.idExpiryStatus,
                dateOfBirth: response.body.dateOfBirth,
                dateOfBirthHijri: response.body.dateOfBirthHijri,
                consumerStatus: response.body.consumerStatus,
                consumerName: response.body.consumerName,
                isEDDSurveyRequired: response.body.isEDDSurveyRequired,
                unverifiedDateOfBirth: response.body.unverifiedDateOfBirth,
                unverifiedDateOfBirthHijri:
                  response.body.unverifiedDateOfBirthHijri,
              })
            );

            AppContext.put(LOGIN_DOB, {
              unverifiedDateOfBirth: response.body.unverifiedDateOfBirth,
              unverifiedDateOfBirthHijri:
                response.body.unverifiedDateOfBirthHijri,
              dateOfBirth: response.body.dateOfBirth,
              dateOfBirthHijri: response.body.dateOfBirthHijri,
            });

            setUserMobileInCrashlytics(response.body.mobileNumber);

            const loginData: Record<string, unknown> = {
              mobile: response.body.mobileNumber,
              securityToken: response.body.securityToken,
              refreshSecurityToken: response.body.refreshSecurityToken,
              pendingTermsAndConditionVersion:
                response.body.pendingTermsAndConditionVersion,
              isEDDSurveyRequired: response.body.isEDDSurveyRequired,
            };

            if (req?.poiNum) {
              loginData.poiNumber = req.poiNum;
              AppContext.put(
                LOGIN_DATA,
                {
                  consumerId: response.body.consumerId,
                  poiNum: req.poiNum,
                  mobile: response.body.mobileNumber,
                },
                true
              );
            }

            RootReducer.dispatch(SetLoginProcessDataAction(loginData));

            RootReducer.dispatch(setLoginData({ ...response }));
            API.lastLoginDate = new Date();

            res(response);
          } catch (err: any) {
            crashlyticsLogs('Catch - In SharedProcess.ts');
            crashlyticsRecordError(err);

            rej(err);
          }
        });
      };

      const fetchRemoteConfig = async (response) => {
        crashlyticsLogs('When fetchRemoteConfig start - In SharedProcess.ts');
        return new Promise(async (res, rej) => {
          try {
            await Util.Functions.fetchRemoteConfig();
            analytics.setUserId(response.body.mobileNumber);
            const isFhpEnabled = Util.RemoteConfig.isFhpEnabled();
            if (isFhpEnabled) {
              initFhp();
              loginFhp(response.body.consumerId);
            }

            setTimeout(() => {
              authChat();
            }, 1000);

            res(true);
          } catch (error) {
            console.error('loginProcess', 'fetchRemoteConfig', error);
            crashlyticsLogs(
              'When fetchRemoteConfig Failed - In SharedProcess.ts'
            );
            crashlyticsRecordError(error);
            rej(error);
          }
        });
      };

      try {
        AppContext.clearAll(req.persistKeys || []);
        loginResponse = await callLogin();

        const hasConsent = await this.getConsentStatus();
        RootReducer.dispatch(setIsPrivacyConsent(hasConsent));

        await fetchRemoteConfig(loginResponse).then;
        await Util.Extension.SetUserInfo({
          consumerId: loginResponse?.body?.consumerId || '',
          passcode: req.passcode,
        });
        const localStorageData: Partial<SaveLoggedInUserInLocalStorageType> = {
          profilePic: '',
          userName: { ar: '', en: '' },
          isLoggedIn: true,
          consumerId: loginResponse?.body?.consumerId || '',
          walletId: loginResponse?.body?.wallets?.[0]?.id || '',
          mobile: loginResponse?.body?.mobileNumber,
        };

        if (req?.poiNum) {
          localStorageData.poiNumber = req.poiNum;
        }

        this.SaveLoggedInUserInLocalStorage(
          localStorageData as SaveLoggedInUserInLocalStorageType
        ).then();
        resolve(true);
      } catch (e: any) {
        const errorCode = e?.errorCode || '';
        console.error('loginProcess', e);
        if (errorCode !== 'E430266') {
          RootReducer.dispatch(
            SetToast(API.getErrorMessage(errorCode, e), 'danger')
          );
        }
        crashlyticsRecordError(e);
        reject(e);
        return;
      }
    });
  }

  async LoginProcess(req: {
    passcode: string;
    lang: string;
    otpToken?: string;
    mobileNum?: string;
    poiNum?: string;
    isFirstTime?: boolean;
    persistKeys?: string[];
    loginResponse: object;
  }): Promise<unknown> {
    return new Promise(async (resolve, reject) => {
      let mobile: string | number | null = null;
      let loginResponse: LoginResponseType = RootReducer.getState().LoginData;

      try {
        await queryClient.invalidateQueries();
      } catch (e) {
        console.log('queryClient error');
      }
      const callBackgroundProcess = async (response) => {
        crashlyticsLogs(
          'When callBackgroundProcess start - In SharedProcess.ts'
        );
        return new Promise(async (res, rej) => {
          try {
            //set crashlytics user ID
            crashlyticsSetUserId(getCrashlytics(), response.body.consumerId);
            analytics.setUserId(response.body.consumerId);
            analytics.setUserProperties({
              consumerID: response.body.consumerId,
            });

            // try {
            //   //setTimeout(()=>{
            //   API.API_Calls.Authentication.getPartnerToken({})
            //     .then((strapiToken) => {
            //       if (strapiToken.withError !== true) {
            //         API.strapiToken = JSON.stringify({
            //           content: strapiToken.body.strapi_token.content,
            //           iv: strapiToken.body.strapi_token.iv,
            //         });
            //         RootReducer.dispatch(
            //           SetLoginProcessDataAction({
            //             strapiToken: {
            //               content: strapiToken.body?.strapi_token?.content,
            //               iv: strapiToken?.body?.strapi_token?.iv,
            //             },
            //             firebaseToken: strapiToken?.body?.firebase_token?.token,
            //           })
            //         );

            //         fetchStrapiContent().then;
            //       }
            //     })
            //     .catch((e) => {
            //       crashlyticsRecordError(e);
            //       console.error('loginProcess', 'getPartnerToken', e);
            //     });
            //   //}, 0)
            // } catch (e) {
            //   crashlyticsRecordError(e);
            //   //todo check with business if we have to stop the process incase the tokens is not received
            //   // RootReducer.dispatch(
            //   //   SetToast(API.getErrorMessage(e.errorCode), 'danger'),
            //   // );
            //   // reject();
            //   // return;
            // }
            try {
              messaging()
                .getToken()
                .then((FCMToken) => {
                  if (FCMToken) {
                    try {
                      API.API_Calls.Notifications.notificationTokenManage({
                        pushNotificationToken: FCMToken,
                      }).then;
                    } catch (e) {
                      crashlyticsRecordError(e);

                      console.error('notificationTokenManage', e);
                    }
                  }
                })
                .catch((err) => {
                  crashlyticsRecordError(err);

                  console.error('loginProcess', 'FCMToken', err);
                });
            } catch (e) {
              crashlyticsRecordError(e);

              console.error('Error with firebase: ', e);
            }

            try {
              API.API_Calls.Store.getMarketplaceToken({
                purpose: 'dmpSplit',
              }).then(() => {
                // TODO: Check if we need it
                setDeliveryAddressHeaders()
                  .then()
                  .catch((e) => e);
              });
            } catch (e) {
              crashlyticsRecordError(e);

              console.error('Error with dmpSplitToken: ', e);
            }

            // try {
            //   API.API_Calls.NGO.getNGOToken({purpose: 'ngo'}).then();
            // } catch (e) {
            //   crashlyticsRecordError(e);

            //   console.error('Error with getNGOToken: ', e);
            // }

            //get notifications counter
            if (Util.Functions.isLoggedIn() === true) {
              this.GetNotificationsCounter(response.body.wallets[0].id);
            }
            //get app link
            try {
              getInviteFriendLink(response?.body?.consumerId).then();
            } catch (e) { }
            res(true);
          } catch (error) {
            crashlyticsRecordError(error);

            rej(error);
          }
        });
      };

      const fetchStrapiContent = async () => {
        crashlyticsLogs('When fetchStrapiContent start - In SharedProcess.ts');
        return new Promise(async (res, rej) => {
          try {
            const [response2] = await Promise.all(
              [API.API_Calls.General.getRatingFN({})].map((p) =>
                p.catch((e) => e)
              )
            );

            if (response2) {
              await AsyncStorage.setItem(
                'ratingFNList',
                JSON.stringify(response2)
              );
              RootReducer.dispatch(SetRatingFNList(response2));
            }
            res(true);
          } catch (e) {
            crashlyticsRecordError(e);

            console.error('loginProcess', 'getRatingFN', e);
            res(false);
          }
        });
      };

      const fetchDetails = async (loginResponse) => {
        crashlyticsLogs('When fetchDetails start - In SharedProcess.ts');
        return new Promise(async (res, rej) => {
          try {
            const [consumerDetails, walletDetails] = await Promise.all([
              API.API_Calls.ConsumerMng.getConsumerDetails({
                consumerId: loginResponse?.body?.consumerId,
                calculatePendingRequests: true,
                invalidateCache: true,
              }),
              API.API_Calls.WalletManage.getWalletDts({
                walletId: loginResponse?.body?.wallets?.[0].id,
              }),
            ]);

            if (consumerDetails.withError === true) {
              RootReducer.dispatch(
                SetToast(
                  API.getErrorMessage(consumerDetails?.errorCode),
                  'danger'
                )
              );
              crashlyticsRecordError(
                new Error(`consumerDetails: ${consumerDetails?.errorCode}`)
              );

              rej(consumerDetails);
              return;
            } else if (walletDetails.withError === true) {
              RootReducer.dispatch(
                SetToast(
                  API.getErrorMessage(walletDetails?.errorCode),
                  'danger'
                )
              );
              crashlyticsRecordError(
                new Error(`walletDetails: ${walletDetails?.errorCode}`)
              );
              rej(walletDetails);
              return;
            }

            if (consumerDetails?.body?.poiNumber) {
              RootReducer.dispatch(
                SetLoginProcessDataAction({
                  poiNumber: consumerDetails.body.poiNumber,
                })
              );
            }

            const tierDetails = await API.API_Calls.WalletManage.getTierDetails(
              {
                tierId:
                  consumerDetails?.body?.wallets?.[0]?.tierId ||
                  loginResponse?.body?.wallets?.[0].tier,
              }
            );
            if (tierDetails.withError === true) {
              RootReducer.dispatch(
                SetToast(API.getErrorMessage(tierDetails?.errorCode), 'danger')
              );
              crashlyticsRecordError(
                new Error(`tierDetails: ${tierDetails?.errorCode}`)
              );
              rej(tierDetails);
              return;
            }
            consumerDetails.source = 'storage';
            walletDetails.source = 'storage';
            tierDetails.source = 'storage';
            // we don't use it
            // AppContext.put('consumerDetails', consumerDetails, true);
            // await AsyncStorage.setItem(
            //   Util.Constants.ASYNC_STORAGE_KEYS.CONSUMER_DETAILS,
            //   JSON.stringify(consumerDetails)
            // );
            // we don't use it
            // await AsyncStorage.setItem(
            //   'walletDetails',
            //   JSON.stringify(walletDetails)
            // );
            // we don't use it
            await AsyncStorage.setItem(
              Util.Constants.ASYNC_STORAGE_KEYS.TIER_DETAILS,
              JSON.stringify(tierDetails)
            );

            const { LoginStatus } = RootReducer.getState();
            const storedTierID = AppContext.get(
              Util.Constants.THEME.TIER_CODE,
              true
            )?.tierID;
            const responseTierID = tierDetails?.body?.code;

            if (
              LoginStatus === LOGIN_STATUS.DEVICE_NOT_REGISTERED ||
              storedTierID !== responseTierID
            ) {
              resetTheme(responseTierID);
            }
            res([consumerDetails, walletDetails, tierDetails]);
            //get notifications counter
          } catch (error) {
            crashlyticsRecordError(error);
            rej(error);
          }
        });
      };

      const callBackgroundProcessAfterUserDetails = async (
        consumerDetails,
        walletDetails,
        tierDetails
      ) => {
        crashlyticsLogs(
          'When callBackgroundProcessAfterUserDetails start - In SharedProcess.ts'
        );
        return new Promise(async (res, rej) => {
          try {
            const fetchConsumerOccupation = async () => {
              return new Promise(async (resOcc, rejOcc) => {
                API.API_Calls.General.getConsumerOccupation({
                  listID: '003',
                  val5: consumerDetails.body.jobCategory,
                })
                  .then((jobCategory) => {
                    RootReducer.dispatch(
                      setUserOccupation(jobCategory?.[0]?.val4 || '')
                    );
                    resOcc(jobCategory[0]?.val4);
                  })
                  .catch((error) => {
                    crashlyticsRecordError(error);

                    resOcc(consumerDetails?.body?.jobCategory || '');
                  });
              });
            };

            /*
             * sometime the partners/token api does not return the strpi token quickly, hence,
             * this timer will check the strapi token every 100ms until the token becomes exist
             * then GetConsumerOccupation will be called.
             */
            let timeout = 0;
            const timer = setInterval(async () => {
              timeout += 100;
              if (API.strapiToken) {
                const cat = await fetchConsumerOccupation();
                RootReducer.dispatch(setUserOccupation(String(cat)));
                clearInterval(timer);
              }
              if (timeout > 10000) {
                clearInterval(timer);
              }
            }, 100);

            // Update promotional consent (SMS & Push) based on user choice during registration
            try {
              // 1. Check local state
              const isPromotionalOptedIn = AppContext.get(
                PROMOTIONAL_CONSENT_OPTED_IN,
                true
              );
              // 2. Only proceed if explicitly opted out
              if (isPromotionalOptedIn === false) {
                // Use cached consents from getConsentStatus to avoid duplicate API calls
                const consentResponse =
                  await API.API_Calls.ConsentManagement.inquireConsents();
                if (consentResponse?.withError) {
                  throw new Error('Failed to fetch existing consents');
                }
                const allConsents = consentResponse?.body?.consents || [];

                if (Array.isArray(allConsents)) {
                  const promotionalPolicies = [
                    Util.Constants.CONSENTS.POLICY.SMS_NOTIFICATIONS,
                    Util.Constants.CONSENTS.POLICY.PUSH_NOTIFICATIONS,
                  ];

                  // 3. Filter existing policies and map them to the update payload
                  const toUpdate = allConsents
                    .filter((item: any) =>
                      promotionalPolicies.includes(item.policyId)
                    )
                    .map((existing: any) => ({
                      channelType: existing.channelType,
                      entityId: existing.entityId,
                      entityIdType: existing.entityIdType,
                      policyId: existing.policyId,
                      policyVersion: existing.policyVersion,
                      isConsentGranted: false, // Explicitly false based on the outer condition
                      deconsentDate: getFormatedTimeStamp(
                        'YYYY-MM-DDTHH:mm:ss'
                      ),
                    }));

                  // 4. Send the update if we found matching policies
                  if (toUpdate.length > 0) {
                    await API.API_Calls.ConsentManagement.updateConsumerConsent(
                      {
                        consents: toUpdate,
                      }
                    );
                  }
                }
              }
              // 5. Delete local state ONLY after a successful API sync
              AppContext.delete(PROMOTIONAL_CONSENT_OPTED_IN, true);
            } catch (error) {
              console.error('updatePromotionalConsent error:', error);
            }

            res(true);
          } catch (error) {
            rej(error);
          }
        });
      };

      try {
        AppContext.clearAll(req?.persistKeys || []);
        loginResponse = RootReducer.getState().LoginData;
        console.log('loginResponse', loginResponse);
        mobile = loginResponse?.body?.mobileNumber || '';
        callBackgroundProcess(loginResponse).then;
      } catch (e: any) {
        const errorCode = e?.errorCode || '';
        console.error('loginProcess', e);
        if (errorCode !== 'E430266') {
          RootReducer.dispatch(
            SetToast(API.getErrorMessage(errorCode, e), 'danger')
          );
        }
        crashlyticsRecordError(e);
        reject(e);
        return;
      }

      crashlyticsLogs('When AsyncStorage start - In SharedProcess.ts');
      let savedUrpayContacts = AppContext.get(CASH_MOBILE_FILTER, true);
      if (savedUrpayContacts?.length > 0) {
        RootReducer.dispatch(SetContactsListAction(savedUrpayContacts));
      }

      let userDetailsStr = AppContext.get(
        Util.Constants.ASYNC_STORAGE_KEYS.USER_DETAILS,
        true
      );
      let ratingFNListStr = await AsyncStorage.getItem('ratingFNList');

      let consumerDetailsStr = AppContext.get(
        Util.Constants.ASYNC_STORAGE_KEYS.CONSUMER_DETAILS_DATA,
        true
      );

      if (userDetailsStr) {
        let userDetails: UserDetailsType = userDetailsStr;
        let consumerDetails = consumerDetailsStr || '';

        if (ratingFNListStr) {
          const ratingFNListDetails = JSON.parse(ratingFNListStr || '');
          RootReducer.dispatch(SetRatingFNList(ratingFNListDetails));
        }

        RootReducer.dispatch(SetUserDetails(userDetails));
        if (consumerDetails.body.pendingLinkToFamilyRequestsCount) {
          RootReducer.dispatch(
            setFamilyCount({
              count: consumerDetails.body.pendingLinkToFamilyRequestsCount,
              source: 'storage',
            })
          );
        }
        RootReducer.dispatch(
          setUserAddress(consumerDetails.body.consumerAddress)
        );
        RootReducer.dispatch(setShowBalance(consumerDetails.body?.showBalance));
        RootReducer.dispatch(SetUserDetails(userDetails));
        //store security key , device token & set IsDeviceLoggedIn as true in async storage
        RootReducer.dispatch(
          SetLoginProcessDataAction({
            securityToken: loginResponse?.body?.securityToken,
            refreshSecurityToken: loginResponse?.body?.refreshSecurityToken,
          })
        );

        //navigate to

        let tierDetails: any = await AsyncStorage.getItem(
          Util.Constants.ASYNC_STORAGE_KEYS.TIER_DETAILS
        );

        if (tierDetails) {
          tierDetails = JSON.parse(tierDetails);
          RootReducer.dispatch(setUserTierDetails(tierDetails?.body));

          resolve({ userDetails: userDetails, tierDetails: tierDetails.body });
        }
      }

      try {
        // @ts-ignore
        const [consumerDetails, walletDetails, tierDetails] =
          await fetchDetails(loginResponse);
        callBackgroundProcessAfterUserDetails(
          consumerDetails,
          walletDetails,
          tierDetails
        ).then;

        const image64: string =
          (await Util.Functions.profileImageBase64(
            consumerDetails?.body?.profilePic,
            API.strapiToken
          )) || '';

        let seasonDetails: {
          withError?: boolean;
          body?: {
            seasons?: Array<{
              seasonId?: string;
              canCreateEdiyah?: string;
            }>;
          };
        } | null = null;
        try {
          seasonDetails = await API.API_Calls.Ediyah.getSeasonDetails({
            isActive: true,
          });
          if (seasonDetails?.withError === true) {
            seasonDetails = null;
          }
        } catch (e) {
          crashlyticsRecordError(e);
          seasonDetails = null;
        }

        let userDetails: UserDetailsType = {
          consumerName: {
            en: consumerDetails.body.name.en,
            ar: consumerDetails.body.name.ar,
          },
          consumerFirstName: {
            en: consumerDetails.body.firstName.en,
            ar: consumerDetails.body.firstName.ar,
          },
          status: consumerDetails.body.status,
          consumerStatus: consumerDetails.body.consumerStatus,
          showingNameBasedOnLang:
            req.lang === 'en'
              ? consumerDetails.body.name.en
              : consumerDetails.body.name.ar,
          showingFirstNameBasedOnLang:
            req.lang === 'en'
              ? consumerDetails.body.firstName.en
              : consumerDetails.body.firstName.ar,
          showProfilePic: consumerDetails.body.showProfilePic,
          poiNumber: consumerDetails.body.poiNumber,
          allowPromotions: consumerDetails.body.allowPromotions,
          allowQRCodePaymentBeforeLogin:
            consumerDetails.body.allowQRCodePaymentBeforeLogin,
          incomeRange: consumerDetails.body.incomeRange,
          basicIncomeSource: consumerDetails.body.basicIncomeSource,
          employer: consumerDetails.body.employer,
          jobTitle: consumerDetails.body.jobTitle,
          employmentStatus: consumerDetails.body.employmentStatus,
          email: consumerDetails.body.email,
          isIdExpired: consumerDetails.body.isIdExpired,
          isIdValidated: consumerDetails.body.isIdValidated,
          isKYCValid: consumerDetails.body.isKYCValid,
          isNafathNeeded: consumerDetails?.body?.isNafathNeeded,
          riskFactorCode: consumerDetails?.body?.riskFactorCode,
          isEDDSurveyRequired: consumerDetails?.body?.isEDDSurveyRequired,
          kycStatus: consumerDetails.body.kycStatus,
          dateOfBirth: consumerDetails.body.dateOfBirth,
          dateOfBirthHijri: consumerDetails.body.dateOfBirthHijri,
          jobCategory: consumerDetails.body.jobCategory,
          profilePic: image64,
          profilePicPath: consumerDetails?.body?.profilePic,
          showName: consumerDetails.body.showName,
          walletStatus: walletDetails.body.status,
          availableBalance: walletDetails.body.availableBalance,
          currentBalance: walletDetails.body.currentBalance,
          holdBalance: walletDetails.body.holdBalance,
          virtualIBAN:
            walletDetails.body.virtualIBAN ||
            consumerDetails?.body?.virtualIBAN,
          deactivationReasons: consumerDetails.body.deactivationReasons,
          firstNameAndLastNameBasedOnLang:
            req.lang === 'en'
              ? `${consumerDetails?.body?.firstName?.en} ${consumerDetails?.body?.familyName?.en}`
              : `${consumerDetails?.body?.firstName?.ar} ${consumerDetails?.body?.familyName?.ar}`,
          preferedLanguage: consumerDetails.body.preferedLanguage,
          isIdAboutToExpire: consumerDetails.body.isIdAboutToExpire,
          poiExpiryDate: consumerDetails.body.poiExpiryDate,
          poiExpiryDateHijri: consumerDetails.body.poiExpiryDateHijri,
          isTahakookVerified: consumerDetails.body.isTahakookVerified,
          isPoliticallyRelated: consumerDetails.body.isPoliticallyRelated,
          isIdRenewalEnabled: consumerDetails.body.isIdRenewalEnabled,
          numberOfDaysBeforeIdExpiry:
            consumerDetails.body.numberOfDaysBeforeIdExpiry,
          seasonId:
            seasonDetails !== null
              ? {
                seasonId: seasonDetails?.body?.seasons?.[0]?.seasonId,
                canCreateEdiyah:
                  seasonDetails?.body?.seasons?.[0]?.canCreateEdiyah,
              }
              : null,
          blocks: consumerDetails.body.blocks,
          checkUserStatus: consumerDetails.body.checkUserStatus,
          isKYCAboutToExpire: consumerDetails.body.isKYCAboutToExpire,
          numberOfDaysBeforeKYCExpiry:
            consumerDetails.body.numberOfDaysBeforeKYCExpiry,
          kycDate: consumerDetails.body.kycDate,
          gender: consumerDetails.body.gender,
          nameEn: consumerDetails.body.nameEn,
          nationality: consumerDetails.body.nationality,
          countryOfBirth: consumerDetails.body.countryOfBirth,
        };
        if (consumerDetails.body.pendingLinkToFamilyRequestsCount) {
          RootReducer.dispatch(
            setFamilyCount({
              count: consumerDetails.body.pendingLinkToFamilyRequestsCount,
              source: 'API',
            })
          );
        }

        AppContext.put(
          Util.Constants.ASYNC_STORAGE_KEYS.USER_DETAILS,
          userDetails,
          true
        );
        AppContext.put(
          Util.Constants.ASYNC_STORAGE_KEYS.CONSUMER_DETAILS_DATA,
          consumerDetails,
          true
        );

        RootReducer.dispatch(setUserTierDetails(tierDetails.body));
        RootReducer.dispatch(
          setUserAddress(consumerDetails.body.consumerAddress)
        );
        RootReducer.dispatch(setShowBalance(consumerDetails.body?.showBalance));
        RootReducer.dispatch(SetUserDetails(userDetails));
        try {
          topupUtils.GetSavedCards();
        } catch (e) {
          crashlyticsRecordError(e);
          console.error('Error with GetSavedCards: ', e);
        }
        //store security key , device token & set IsDeviceLoggedIn as true in async storage
        RootReducer.dispatch(
          SetLoginProcessDataAction({
            securityToken: loginResponse?.body?.securityToken,
            refreshSecurityToken: loginResponse?.body?.refreshSecurityToken,
          })
        );

        //navigate to
        if (!userDetailsStr) {
          resolve({ userDetails: userDetails, tierDetails: tierDetails.body });
        }

        const isAuthorized = await Util.Functions.CheckContactsPermission(
          false
        );
        if (isAuthorized) {
          RootReducer.dispatch(
            SetLoginProcessDataAction({ allowedGetContacts: true })
          );
          await this.GetContactsList();
        } else {
          RootReducer.dispatch(SetContactsListAction([]));
          RootReducer.dispatch(SetOptimizedAction({}));
        }
      } catch (e) {
        const errorCode = e?.errorCode || '';
        console.error('loginProcess', e);
        RootReducer.dispatch(
          SetToast(API.getErrorMessage(errorCode, e), 'danger')
        );
        crashlyticsRecordError(e);
        reject(e);
        return;
      }

      const userDetails = RootReducer.getState()?.UserDetails;

      const localThemes = await Util.DynamicVersions.getDynamicVersion(
        'themes'
      );
      const localLightTheme = localThemes?.lightTheme;
      const localDarkTheme = localThemes?.darkTheme;
      // TODO: Remove this part of dynamicVersions API call
      let response1;

      try {
        response1 = await API.API_Calls.DynamicVersions.dynamicVersions({
          channelId: Util.Constants.CHANNEL_ID,
          persona: {
            age: moment.utc().diff(userDetails.dateOfBirth, 'years'),
            poiNumber: userDetails.poiNumber,
            lightTheme: localLightTheme,
            darkTheme: localDarkTheme,
          },
        });
      } catch (e) {
        crashlyticsRecordError(e);
        console.error('error dynamic items: ', e);
      }

      const persona = response1?.persona;
      const finalThemes = {
        lightTheme: persona?.lightTheme ?? localLightTheme,
        darkTheme: persona?.darkTheme ?? localDarkTheme,
      };

      // Cache new received images
      if (persona?.lightTheme) {
        await Util.Functions.cacheThemeImages(
          finalThemes.lightTheme,
          API.strapiToken
        );
      }
      if (persona?.darkTheme) {
        await Util.Functions.cacheThemeImages(
          finalThemes.darkTheme,
          API.strapiToken
        );
      }

      // Store in dynamic versioning
      Util.DynamicVersions.setDynamicVersion('themes', finalThemes);

      // Dispatch to redux
      if (persona) {
        RootReducer.dispatch(SetPersonaAction(persona));
      }

      if (finalThemes.lightTheme) {
        const calculatedTheme = Util.Themes.calculateTheme(
          finalThemes.lightTheme
        );
        RootReducer.dispatch(SetThemeAction(calculatedTheme));
        if (calculatedTheme?.splash?.bgColor === '#000111') {
          RootReducer.dispatch(setIsOccasion(true));
        }
      }
      // Util.Extension.SetUserInfo({
      //   consumerId: loginResponse?.body?.consumerId || '',
      //   passcode: req.passcode,
      // });
      //Logic for due bills notification counter icon
      const dueBillCheckTime = mmkvStorage.getString('lastDueBillCheckTime');
      const tfBillCheckTime = mmkvStorage.getString('lastTFBillsCheckTime');
      // TODO: move this logic to a more preloading.ts place, since it's not related to login process
      const isUserInactive =
        userDetails.consumerStatus === Util.Constants.USER_STATUS.INACTIVE;

      const IsPaymentsTabEntitled = Util.Functions.IsItemEntitled(
        Util.Constants.ITEM_ENTITLEMENTS.PAYMENT_CONTAINER
      )?.entitled;

      if (
        IsPaymentsTabEntitled &&
        (req.isFirstTime ||
          !dueBillCheckTime ||
          !moment().isSame(dueBillCheckTime, 'day'))
      ) {
        const IsItemEntitled = Util.Functions.IsItemEntitled(
          Util.Constants.ITEM_ENTITLEMENTS.PRELOADING_APIS
        )?.entitled;

        if (IsItemEntitled || isUserInactive) {
          return;
        }
        mmkvStorage.set('sadadDueBillsCount', 0);
        API.API_Calls.SADAD.GetSavedSadadBills(true);
      }
      if (
        req.isFirstTime ||
        !tfBillCheckTime ||
        !moment().isSame(tfBillCheckTime, 'day')
      ) {
        const IsItemEntitled = Util.Functions.IsItemEntitled(
          Util.Constants.ITEM_ENTITLEMENTS.PRELOADING_APIS
        )?.entitled;

        if (IsItemEntitled || isUserInactive) {
          return;
        }
        mmkvStorage.set('TFBillsCount', 0);
        const [billersRes, servicesRes, fieldsRes] = await Promise.all([
          API.API_Calls.MOI.GetSadadMOIBillersList(),
          API.API_Calls.MOI.GetSadadMOIBillersController({
            billerId: '093',
          }),
          API.API_Calls.MOI.GetSadadMOIBillersControllerService({
            mode: 'payment',
            serviceId: '040',
          }),
        ]);
        const userDetails = RootReducer.getState()?.UserDetails;
        const UserWallets: ReducerTypes = RootReducer.getState()?.UserWallets;
        // getUserPoiNumber
        const newFormValues = {
          '114': userDetails.poiNumber,
          category: billersRes?.body?.billers?.find(
            (b) => b.billerId === MOI_BILLERS.TRAFFIC_VIOLATION
          ),
          service: servicesRes?.body?.services?.find(
            (s) => s.serviceId === MOI_SERVICES.VIOLATOR_ID
          ),
        };

        const listOfFields = fieldsRes.body?.services?.[0]?.fields || [];
        const sortedFields = sortBy(Object.values(listOfFields), [
          'fieldSequence',
        ]);

        const dynamicFieldsParams = MOIUtils.GetDynamicFieldsParams({
          values: newFormValues,
          fields: sortedFields,
          mode: MOI_MODES.PAYMENT,
        });

        API.API_Calls.MOI.GetSadadMOIFees({
          IDType: SadadUtils.GetIDType(userDetails.poiNumber),
          IDNumber: userDetails.poiNumber,
          billerID: MOI_BILLERS.TRAFFIC_VIOLATION,
          serviceID: MOI_SERVICES.VIOLATOR_ID,
          walletNumber: UserWallets?.[0]?.id,
          ...dynamicFieldsParams,
        });
      }
    });
  }

  Logout = async () => {
    const ASKeysToKeep = [
      Util.Constants.ASYNC_STORAGE_KEYS.LANG,
      Util.Constants.ASYNC_STORAGE_KEYS.NOTIFICATION_LANG,
      Util.Constants.ASYNC_STORAGE_KEYS.TOOLTIP,
      Util.Constants.ASYNC_STORAGE_KEYS.WHEELTUTORIAL,
      Util.Constants.ASYNC_STORAGE_KEYS.WHEEL_RECIVER_TUTORIAL,
      Util.Constants.ASYNC_STORAGE_KEYS.SHOW_TOUR,
      Util.Constants.ASYNC_STORAGE_KEYS.CURRENT_ENV,
    ];
    const ASAllKeys = await AsyncStorage.getAllKeys();
    const ASKeysToRemove = ASAllKeys.filter(
      (key) => !ASKeysToKeep.includes(key)
    );
    await AsyncStorage.removeMany(ASKeysToRemove);

    const MMKVKeysToKeep = [
      Util.Constants.MMKV_KEYS.AUTO_TOPUP_ONBOARDED,
      Util.Constants.MMKV_KEYS.TOPUP_TOOLTIP_DISPLAYED,
      Util.Constants.MMKV_KEYS.TAKAFUL,
      Util.Constants.MMKV_KEYS.ERRORS_CONFIG,
      Util.Constants.MMKV_KEYS.ATM_QR_CASHOUT_ONBOARDED,
      Util.Constants.MMKV_KEYS.ABSHER.DAILY_ATTEMPTS,
      Util.Constants.MMKV_KEYS.ABSHER.DAILY_ATTEMPTS_DATE,
      Util.Constants.MMKV_KEYS.TRANSACTION_GAME_ONBOARDED,
      Util.Constants.ASYNC_STORAGE_KEYS.ENVIRONMENTS_DATA,
      // Open Banking intro is shown once per device, so it must survive unlink.
      OPEN_BANKING_ONBOARDING_SEEN,
    ];
    const MMKVAllKeys = mmkvStorage.getAllKeys();
    for (let key of MMKVAllKeys) {
      if (!MMKVKeysToKeep.includes(key)) {
        // mmkvStorage.delete(key);
        AppContext.delete(key, true);
      }
    }
    AppContext.put(Util.Constants.ASYNC_STORAGE_KEYS.SHOW_TOUR, 'false', true);
    GameContext.clearAll();
    analytics.endSession();
    AppContext.put(
      Util.Constants.THEME.IS_DARK,
      { isDark: AppStylesV2.isDark },
      true
    );
    await Util.Functions.ResetBio();
    RootReducer.dispatch(ClearReducer());

    API.clearHeaderData();
    resetTheme();
    RootReducer.dispatch(SetLoginStatus(LOGIN_STATUS.DEVICE_NOT_REGISTERED));
    logoutChat()
  };

  /**
   * Ends the current session without unlinking the device.
   * Local storage is left untouched so the device stays trusted, which sends the
   * user back to the quick login (passcode) screen instead of registration.
   * No device removal API is called, so no unlink SMS is sent.
   *
   * If the device was never registered there is no trusted session to fall back
   * to, so this defers to the full `Logout`.
   */
  SessionLogout = async (navigation?: any) => {
    const isDeviceRegistered = await AsyncStorage.getItem(
      Util.Constants.ASYNC_STORAGE_KEYS.IS_LOGGED_IN
    );
    if (isDeviceRegistered !== 'true') {
      return this.Logout();
    }

    try {
      const isFhpEnabled = Util.RemoteConfig.isFhpEnabled();
      if (isFhpEnabled) {
        setSessionId('', (e) => console.error('SessionLogout-FHP:', e));
      }
    } catch (e) {
      console.error('SessionLogout-fhp', e);
    }
    analytics.endSession();
    AppContext.put(IS_SESSION_OUT, true)
    RootReducer.dispatch(SetLoginStatus(LOGIN_STATUS.DEVICE_LOGGED_IN));
    if (navigation) {
      navigation.reset({
        index: 0,
        routes: [{ name: PublicRoutes.AUTHENTICATION.QUICK_LOGIN_PASSCODE }],
      });
    }
  };

  async getUpgradeConsumerRules() {
    try {
      const response = await API.API_Calls.ConsumerMng.upgradeConsumerRules(
        true
      );
      if (response.withError === true) {
        return;
      } else {
        RootReducer.dispatch(setUserUpgradeConsumerRules(response.body));
        RootReducer.dispatch(SetRules(response.body));
        return response.body;
      }
    } catch (e) {
      console.error('get rules failed', JSON.stringify(e));
    }
  }

  getConsentStatus = async () => {
    return new Promise<boolean>(async (res, rej) => {
      try {
        const postRegActive =
          AppContext.get(FIRST_LOGIN_AFTER_REGISTRATION_SKIP_CONSENT, true) ===
          true;
        if (postRegActive) {
          res(true);
          return;
        }

        // API call to get all user consents
        const consentResponse =
          await API.API_Calls.ConsentManagement.inquireConsents();
        const allConsents = consentResponse?.body?.consents;
        // Handle API error
        if (consentResponse.withError || !Array.isArray(allConsents)) {
          res(true);
          return;
        }

        const pvConsent = allConsents.find(
          (item) =>
            item.policyId === Util.Constants.CONSENTS.POLICY.PRIVACY_POLICY
        );
        const tncConsent = allConsents.find(
          (item) =>
            item.policyId ===
            Util.Constants.CONSENTS.POLICY.TERMS_AND_CONDITIONS
        );
        const pvStatus = pvConsent?.consentStatus === true;
        const tncStatus = tncConsent?.consentStatus === true;
        const hasBoth = !!pvConsent && !!tncConsent;
        const hasConsent = hasBoth && pvStatus && tncStatus;

        res(hasConsent);
      } catch (error) {
        res(true);
      }
    });
  };

  async GetConsumerDetails(
    consumerId: string = '',
    withTier: boolean = false,
    invalidateCache: boolean = false
  ) {
    let consumerDetails;
    return new Promise<void>(async (resolve, reject) => {
      try {
        consumerDetails = await API.API_Calls.ConsumerMng.getConsumerDetails({
          consumerId,
          invalidateCache,
        });

        if (consumerDetails.withError === true) {
          RootReducer.dispatch(
            SetToast(API.getErrorMessage(consumerDetails?.errorCode), 'danger')
          );
          return reject();
        }
      } catch (e) {
        return reject(e);
      }
      try {
        if (withTier) {
          await this.GetTierDetails(consumerDetails.body.wallets[0].tierId);
        }
      } catch (e) {
        return reject(e);
      }
      const { UserDetails } = RootReducer.getState();
      if (UserDetails?.pendingLinkToFamilyRequestsCount) {
        RootReducer.dispatch(
          setFamilyCount({
            count: consumerDetails.body.pendingLinkToFamilyRequestsCount,
            source: 'API',
          })
        );
      }
      let picture = UserDetails?.profilePic;
      if (UserDetails?.profilePicPath !== consumerDetails.body.profilePic) {
        picture = await Util.Functions.profileImageBase64(
          consumerDetails.body.profilePic,
          API.strapiToken
        );
      }

      RootReducer.dispatch(
        setUserAddress(consumerDetails.body.consumerAddress)
      );

      RootReducer.dispatch(
        setUserWallet(
          consumerDetails.body.wallets.map((wallet) => ({
            ...wallet,
            type: wallet.type,
            id: wallet.walletNum,
            tier: wallet.tierId,
            walletNum: wallet.walletNum,
          }))
        )
      );

      const data = {
        consumerName: {
          en: consumerDetails.body.name.en,
          ar: consumerDetails.body.name.ar,
        },
        consumerFirstName: {
          en: consumerDetails.body.firstName.en,
          ar: consumerDetails.body.firstName.ar,
        },
        firstNameAndLastNameBasedOnLang: languageUtil.GetVariableTranslation({
          ar: `${consumerDetails?.body?.firstName?.ar} ${consumerDetails?.body?.familyName?.ar}`,
          en: `${consumerDetails?.body?.firstName?.en} ${consumerDetails?.body?.familyName?.en}`,
        }),
        mobile: consumerDetails.body.mobile,
        consumerStatus: consumerDetails.body.status,
        status: consumerDetails.body.status,
        showProfilePic: consumerDetails.body.showProfilePic,
        allowPromotions: consumerDetails.body.allowPromotions,
        allowQRCodePaymentBeforeLogin:
          consumerDetails.body.allowQRCodePaymentBeforeLogin,
        incomeRange: consumerDetails.body.incomeRange,
        basicIncomeSource: consumerDetails.body.basicIncomeSource,
        employer: consumerDetails.body.employer,
        jobTitle: consumerDetails.body.jobTitle,
        employmentStatus: consumerDetails.body.employmentStatus,
        email: consumerDetails.body.email,
        kycStatus: consumerDetails.body.kycStatus,
        isKYCValid: consumerDetails.body.isKYCValid,
        isNafathNeeded: consumerDetails?.body?.isNafathNeeded,
        riskFactorCode: consumerDetails?.body?.riskFactorCode,
        isEDDSurveyRequired: consumerDetails?.body?.isEDDSurveyRequired,
        isIdExpired: consumerDetails.body.isIdExpired,
        isIdValidated: consumerDetails.body.isIdValidated,
        dateOfBirth: consumerDetails.body.dateOfBirth,
        dateOfBirthHijri: consumerDetails.body.dateOfBirthHijri,
        jobCategory: consumerDetails.body.jobCategory,
        profilePic: picture, //imgBase64,
        profilePicPath: consumerDetails.body.profilePic,
        showName: consumerDetails.body.showName,
        preferedLanguage: consumerDetails.body.preferedLanguage,
        isTahakookVerified: consumerDetails.body.isTahakookVerified,
        isPoliticallyRelated: consumerDetails.body.isPoliticallyRelated,
        isIdAboutToExpire: consumerDetails.body.isIdAboutToExpire,
        isIdRenewalEnabled: consumerDetails.body.isIdRenewalEnabled,
        numberOfDaysBeforeIdExpiry:
          consumerDetails.body.numberOfDaysBeforeIdExpiry,
        isKYCAboutToExpire: consumerDetails.body.isKYCAboutToExpire,
        numberOfDaysBeforeKYCExpiry:
          consumerDetails.body.numberOfDaysBeforeKYCExpiry,
        kycDate: consumerDetails.body.kycDate,
        virtualIBAN: consumerDetails.body.wallets?.[0]?.virtualIBAN,
        nameEn: consumerDetails.body.nameEn,
        nationality: consumerDetails.body.nationality,
        countryOfBirth: consumerDetails.body.countryOfBirth,
      };
      RootReducer.dispatch(SetUserDetails(data));

      return resolve({
        ...data,
        consumerAddress: consumerDetails.body.consumerAddress,
      });
    });
  }

  async GetWalletDetails(walletID: string, invalidateCache: boolean) {
    return new Promise(async (resolve, reject) => {
      try {
        const response = await API.API_Calls.WalletManage.getWalletDts({
          walletId: walletID,
          invalidateCache,
        });
        if (response.withError === true) {
          reject(response);
          response.body.availableBalance;
          response.body.virtualIBAN;
        } else {
          const wallet = response.body;
          RootReducer.dispatch(
            setUserWallet([
              {
                ...wallet,
                id: wallet.walletNumber,
                type: wallet.type,
                tier: wallet.tierId,
              },
            ])
          );

          RootReducer.dispatch(
            SetUserDetails({
              walletStatus: response.body.status,
              availableBalance: response.body.availableBalance,
              currentBalance: response.body.currentBalance,
              holdBalance: response.body.holdBalance,
            })
          );
        }
        resolve(null);
      } catch (e) {
        reject(e);
      }
    });
  }

  async GetTierDetails(tierId: string) {
    return new Promise(async (resolve, reject) => {
      try {
        const response = await API.API_Calls.WalletManage.getTierDetails({
          tierId: tierId,
        });
        if (response.withError === true) {
          reject(response);
        } else {
          RootReducer.dispatch(setUserTierDetails(response.body));
          resolve(response.body);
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
      let finalContacts: any = [];
      let finalIntContacts: any = [];
      let contactsList: any = [];
      try {
        contactsList = await Contacts.getAll();
      } catch (e) {
        console.error('GetContactsList', e);
      }

      for (let x = 0; x < contactsList.length; x++) {
        const contact = contactsList[x];
        for (let y = 0; y < contact.phoneNumbers.length; y++) {
          let phone = contact.phoneNumbers[y];
          phone.number = phone.number.replace(/\s/g, '');
          const index = y;
          const allowedMobilesReg = new RegExp(
            '^\\+9665[0-9]{8}$|^9665[0-9]{8}$|^009665[0-9]{8}$|^05[0-9]{8}$'
          );

          if (allowedMobilesReg.test(phone.number) === false) {
            finalIntContacts.push({
              id: `${contact.recordID}-${phone.id}`,
              firstName: contact.givenName,
              lastName: contact.familyName,
              middleName: contact.middleName ? contact.middleName[0] : '',
              fullName: [
                contact.givenName,
                contact.middleName,
                contact.familyName,
              ]
                .filter(Boolean)
                .join(' '),
              mobile: phone.number,
              mobileLabel: phone.label,
              email: contact.emailAddresses,
              img: contact.thumbnailPath,
              letterThum: `${contact.givenName[0]} ${contact.familyName[0]}`,
            });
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
      const mobilesNumber = finalContacts.map((x) => x.mobile);
      //get urPay mobile stored locally
      let localURPayMobiles: any = await AsyncStorage.getItem(
        Util.Constants.ASYNC_STORAGE_KEYS.URPAY_CONTACTS_MOBILE
      );
      /*parse it to javascript array it will return Array<string>; ['+966....',...]
       * if there is no localMobiles will return empty array*/
      if (localURPayMobiles) {
        localURPayMobiles = JSON.parse(localURPayMobiles);
      } else {
        localURPayMobiles = [];
      }

      let finalURPayContactsList = localURPayMobiles;
      let hasFailure = false;
      try {
        const diffList = _.filter(
          mobilesNumber,
          (x) => localURPayMobiles.indexOf(x) === -1
        );

        //do multiple calls to get the list
        const callsList: any = [];
        //get how many calls we have to do
        const maxNum: number = Env.CONTENT_API_MAX_LENGTH;
        const list = diffList.length / maxNum;
        //mac a copy of the contacts list
        const allContacts = [...diffList];
        const promises: any[] = []

        for (let x = 0; x < list; x++) {
          const contactsToSend = allContacts.splice(0, maxNum);
          promises.push(async () => new Promise<any>(async (resolve, reject) => {
            try {
              const response = await API.API_Calls.General.consumerContactsFilter3({
                mobileContacts: contactsToSend,
              })
              resolve(response)
            } catch (e) {
              reject(e)
              console.log("consumerContactsFilter3", e)
            }
          })
          )
        
        }

        const responses = await Promise.allSettled(promises.map(promise => promise()))
        for (let i = 0; i < responses.length; i++) {
          const response = responses[i]
          const { status, value } = response;
          if (status === 'fulfilled' && value.withError === false) {
            finalURPayContactsList = _.concat(
              value.body.activeMobileContacts,
              finalURPayContactsList
            );
          } else {
            let timeAttepts = 3
            do {
              const retryResponse = await promises[i];
              if (retryResponse?.withError === false) {
                finalURPayContactsList = _.concat(
                  retryResponse.body.activeMobileContacts,
                  finalURPayContactsList
                );
                break;
              }else if(timeAttepts <= 0){
                hasFailure = true
              }
            } while (timeAttepts-- > 0)
          }
        }
      } catch (e) {
        hasFailure = true
        console.error('consumerContactsFilter3', e);
      }
      //sort by full Name
      finalContacts = _.uniqBy(finalContacts, (x) => x.mobile);
      let result = _.sortBy(finalContacts, (x) => {
        const urPayFound = _.find(finalURPayContactsList, {
          mobileNumber: x.mobile,
        });
        if (urPayFound === undefined) {
          x.isURPay = false;
          x.tier = null;
        } else {
          //add isURPay and tier flag
          x.isURPay = true;
          x.tier = urPayFound?.productTierCode;
          x.nationality = urPayFound?.nationality;
        }
        return x.fullName;
      });
      let OptimizedContact = {};
      result.forEach((element) => {
        if (element.isURPay) {
          OptimizedContact[element.mobile] = element.fullName;
        }
      });
      if (!hasFailure) {
        AppContext.put(CASH_MOBILE_FILTER, result, true);
      } else {
        const cachedResult = AppContext.get(CASH_MOBILE_FILTER, true);
        if (cachedResult?.length > 0) {
          result = cachedResult;
        }
      }
      RootReducer.dispatch(SetOptimizedAction(OptimizedContact));
      RootReducer.dispatch(SetContactsListAction(result));
      RootReducer.dispatch(SetIntContactsList(finalIntContacts));
      resolve(result);
    });
  };

  IsARBVerification = async (consumerId: string) => {
    return new Promise(async (resolve) => {
      try {
        const response =
          await API.API_Calls.Authentication.initiateARBConsumerVerification({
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
        console.error('GetConsumerDetails', e);
        resolve(false);
      }
    });
  };

  GetNotificationsCounter = async (walletId: string = '') => {
    try {
      let id = walletId;
      if (!id) {
        const UserWallets: ReducerTypes = RootReducer.getState()?.UserWallets;
        id = UserWallets?.[0]?.id || '';
      }
      const response = await API.API_Calls.Notifications.notificationRetained({
        notificationMethod: 'INBOX',
        offset: 0,
        limit: 10,
        // includeReadMessages: false,
        // includeDeletedMessages: false,
        relationType: API.CONSTANTS.NOTIFICATION_RELATION_TYPES.WALLET_NUM,
        relationValue: id,
        includeDeletedMessages: false,
        includeReadMessages: false,
      });
      if (response.withError === false) {
        RootReducer.dispatch(
          SetNotificationsCounter(
            response.body.transactionsCountDetails.recordsCount
          )
        );
      }
    } catch (e) {
      console.error('SetNotificationsCounter', e);
    }
  };

  GetCartDetails = async () => {
    try {
      const response = await API.API_Calls.FoodPickup.getCart();
      if (response.withError === true) {
        RootReducer.dispatch(
          SetToast(API.getErrorMessage(response?.errorCode), 'danger')
        );
      }

      const totals = await API.API_Calls.FoodPickup.getTotals();
      if (totals.withError === true) {
        RootReducer.dispatch(
          SetToast(API.getErrorMessage(totals?.errorCode), 'danger')
        );
      }
      const cartItemsRes = await API.API_Calls.FoodPickup.getCartItems();
      if (response.withError === true) {
        RootReducer.dispatch(
          SetToast(API.getErrorMessage(response?.errorCode), 'danger')
        );
      } else {
        const item = cartItemsRes.body.map((item) => {
          // return {[`${item.sku}`]: item.qty};
          return { id: item.sku, value: item.qty };
        });
        RootReducer.dispatch(
          SetFoodPickupCart({
            itemsQuantity: response?.body?.itemsQuantity || 0,
            grandTotal: totals?.body?.grandTotal,
            discountAmount: totals?.body?.discountAmount,
            subtotal: totals?.body?.subtotal,
            items: item,
          })
        );
      }
    } catch (e) {
      //dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };

  GetMokafaaData = async (cacheOptions) => {
    return new Promise(async (resolve, reject) => {
      try {
        const response = await API.API_Calls.Payments.getLoyaltyBalance(
          {},
          {
            staleTime: 6 * 60 * 60 * 1000,
            enabled: true,
            TTL: 6 * 60,
            ...(cacheOptions || {}),
          }
        );
        if (response.withError === true) {
          throw response;
        } else {
          let amount = (
            response.body.balance / response.body.loyaltyPointInternalRate
          ).toFixed(2);
          const fetchTime = new Date().getTime().toString();
          const mokafaaData = {
            data: {
              ...(response.body || {}),
              amount: amount,
            },
            timeStamp: fetchTime,
          };
          resolve(mokafaaData);
        }
      } catch (e) {
        reject(e);
      }
    });
  };
}

export default new SharedProcess();
