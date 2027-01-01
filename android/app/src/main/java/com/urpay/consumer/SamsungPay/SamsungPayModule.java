// SamsungPayModule.java
package com.urpay.consumer.SamsungPay;

import android.os.Build;
import android.os.Bundle;
import android.util.Log;

import com.facebook.react.bridge.Arguments;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.WritableArray;
import com.facebook.react.bridge.Promise;
import com.samsung.android.sdk.samsungpay.v2.PartnerInfo;
import com.samsung.android.sdk.samsungpay.v2.SamsungPay;
import com.samsung.android.sdk.samsungpay.v2.SpaySdk;
import com.samsung.android.sdk.samsungpay.v2.StatusListener;
import com.samsung.android.sdk.samsungpay.v2.card.AddCardInfo;
import com.samsung.android.sdk.samsungpay.v2.card.AddCardListener;
import com.samsung.android.sdk.samsungpay.v2.card.Card;
import com.samsung.android.sdk.samsungpay.v2.card.CardManager;
import com.samsung.android.sdk.samsungpay.v2.card.GetCardListener;
import com.facebook.react.bridge.WritableNativeArray;
import java.util.ArrayList;
import java.util.List;


public class SamsungPayModule extends ReactContextBaseJavaModule {
    private static final String TAG = "SamsungPayModule";
    private static int mSPayStatus = 1000;
    private static List<Card> mCards = null;
    private WritableArray mCardArray;

    private static void logError(String tag, String message) {
        if (true) {
            Log.e(tag, message);
        }
    }

    private static void logDebug(String message) {
        if (true) {
            Log.d("==SPAY==", message);
        }
    }

    public SamsungPayModule(ReactApplicationContext reactContext) {
        super(reactContext);
    }

    @Override
    public String getName() {
        return "SamsungPayModule";
    }

    @ReactMethod
    public void getWalletInfo(String serviceId, String issuerName, Promise promise) {
        try {
            // Add bundle keys to get wallet information from Samsung Pay.// This information can be delivered to the Partner Server for an eligibility check.ArrayList<String> keys = new ArrayList<>();keys.add(SamsungPay.WALLET_USER_ID);keys.add(SamsungPay.DEVICE_ID);
            Bundle bundle = new Bundle();
            bundle.putString(SamsungPay.EXTRA_ISSUER_NAME, issuerName);
            bundle.putString(SamsungPay.PARTNER_SERVICE_TYPE, SamsungPay.ServiceType.APP2APP.toString());
            PartnerInfo partnerInfo = new PartnerInfo(serviceId, bundle);
            SamsungPay samsungPay = new SamsungPay(getCurrentActivity(), partnerInfo);

            ArrayList<String> keys = new ArrayList<>();
            keys.add(SamsungPay.WALLET_USER_ID);
            keys.add(SamsungPay.DEVICE_ID);
//        keys.add(SamsungPay.WALLET_PROVIDER_ID);

            samsungPay.getWalletInfo(keys,
                    new StatusListener() {
                        @Override
                        public void onSuccess(int status, Bundle walletData) {
                            try {


                                // For VISA, deviceID can be set to "clientDeviceID" as defined by VISA
                                String deviceId = walletData.get(SamsungPay.DEVICE_ID).toString();
                                // For VISA, walletUserId can be set to "clientWalletAccountID" as defined by VISA
                                String walletUserId = walletData.get(SamsungPay.WALLET_USER_ID).toString();
//                        String walletProvider = walletData.get(SamsungPay.WALLET_PROVIDER_ID).toString();

                                String[] returnArray = new String[2];
                                WritableArray promiseArray = Arguments.createArray();
                                promiseArray.pushString(deviceId);
                                promiseArray.pushString(walletUserId);

                                logError("onSuccess: ", "deviceId " + deviceId);
                                promise.resolve(promiseArray);
                            } catch (Exception ex) {
                                ex.printStackTrace();
                            }
                        }

                        @Override
                        public void onFail(int errorCode, Bundle errorData) {
                            try {
                                // Check the extra error codes in the errorData bundle for all the reasons in
                                // SamsungPay.EXTRA_ERROR_REASON, when provided

                                int errorReason = errorData.getInt(SamsungPay.EXTRA_ERROR_REASON);
                                String extraIdErrorData = errorData.getString(SpaySdk.EXTRA_REQUEST_ID);
                                logError("onFail getWallet ", "errorCode:" + errorCode + " errorReason " + errorReason + " extraIdErrorData " + extraIdErrorData);
                                promise.reject("onFail callback is called,", "errorCode: " + errorCode + " errorReason " + errorReason + " extraIdErrorData " + extraIdErrorData);
                            } catch (Exception ex) {
                                ex.printStackTrace();
                            }
                        }
                    });
        } catch (Exception ex) {
            ex.printStackTrace();
        }
    }

    @ReactMethod
    public void checkStatus(String serviceId, Promise promise) {
        try {
            // Inside startSamsungPay method
            if (mSPayStatus != 1000) {
                promise.resolve(mSPayStatus);
                return;
            }

            mCardArray = new WritableNativeArray();
            if (Build.VERSION.SDK_INT < Build.VERSION_CODES.M) {
                promise.resolve(-1);
                return;
            } else {
                Bundle bundle = new Bundle();
                bundle.putString(SamsungPay.PARTNER_SERVICE_TYPE, SamsungPay.ServiceType.APP2APP.toString());
                PartnerInfo partnerInfo = new PartnerInfo(serviceId, bundle);
                SamsungPay samsungPay = new SamsungPay(getCurrentActivity(), partnerInfo);

                samsungPay.getSamsungPayStatus(new StatusListener() {
                    @Override
                    public void onSuccess(int status, Bundle bundle) {
                        try {
                            logDebug("getSamsungPayStatus.onSuccess.status: " + status);
                            switch (status) {
                                case SamsungPay.SPAY_NOT_SUPPORTED:
                                    mSPayStatus = -2;
                                    // Samsung Pay is not supported samsungPayButton.setVisibility(View.INVISIBLE);
                                    break;
                                case SamsungPay.SPAY_NOT_READY:
                                    // Activate Samsung Pay or update Samsung Pay, if needed
                                    int errorReason = bundle.getInt(SamsungPay.EXTRA_ERROR_REASON);
                                    logDebug("getSamsungPayStatus.onSuccess.errorReason: " + errorReason);
                                    if (errorReason == SamsungPay.ERROR_SPAY_SETUP_NOT_COMPLETED) { // Display an appropriate popup message to the user
                                        mSPayStatus = -4;
                                        samsungPay.activateSamsungPay();
                                    } else if (errorReason == SamsungPay.ERROR_SPAY_APP_NEED_TO_UPDATE) { // Display an appropriate popup message to the user
                                        mSPayStatus = -5;
                                        samsungPay.goToUpdatePage();
                                    } else {
                                        // SPAY_NOT_READY
                                        mSPayStatus = -3;
                                    }
                                    break;
                                case SamsungPay.SPAY_READY:
                                    mSPayStatus = 0;
                                    break;
                                default:
                                    // UNKOWN
                                    mSPayStatus = -7;
                                    break;
                            }

                            promise.resolve(mSPayStatus);
                        } catch (Exception ex) {
                            ex.printStackTrace();
                        }
                    }

                    @Override
                    public void onFail(int errorCode, Bundle bundle) {
                        try {
                            logDebug("getSamsungPayStatus.onFail.errorCode: " + errorCode);
                            promise.reject(String.valueOf(errorCode), String.valueOf(-8));
                        } catch (Exception ex) {
                            ex.printStackTrace();
                        }
                    }
                });
            }
        } catch (Exception ex) {
            ex.printStackTrace();
        }
    }

    @ReactMethod
    public void addToSamsungPay(String serviceId,
                                String visaPayload,
                                String madaPayload,
                                Promise promise) {
        try {
            mCardArray = new WritableNativeArray();
            String cardType = Card.CARD_TYPE_CREDIT;
            String tokenizationProvider = AddCardInfo.PROVIDER_VISA;
            // Samsung Pay does not provide detailed payload information; generate the provisioning payload in
            // accordance with your card network specifications

            Bundle cardDetail = new Bundle();
            cardDetail.putString(AddCardInfo.EXTRA_PROVISION_PAYLOAD, visaPayload);
            AddCardInfo addCardInfo = new AddCardInfo(cardType, tokenizationProvider, cardDetail);

            AddCardInfo secondaryAddCardInfo = null;
            if (madaPayload != null) {
                Bundle secondaryCardDetail = new Bundle();
                secondaryCardDetail.putString(AddCardInfo.EXTRA_PROVISION_PAYLOAD, madaPayload);
                String secondaryTknProvider = AddCardInfo.PROVIDER_MADA;
                secondaryAddCardInfo = new AddCardInfo(cardType, secondaryTknProvider, secondaryCardDetail);
            }

            Bundle bundle = new Bundle();
            bundle.putString(SamsungPay.PARTNER_SERVICE_TYPE, SamsungPay.ServiceType.APP2APP.toString());
            PartnerInfo partnerInfo = new PartnerInfo(serviceId, bundle);
            CardManager cardManager = new CardManager(getCurrentActivity(), partnerInfo);
            logDebug("addToSamsungPay.serviceId: " + serviceId + " ,visaPayload: " + visaPayload + " ,madaPayload: " + madaPayload);

            if (secondaryAddCardInfo != null) {
                cardManager.addCobadgeCard(addCardInfo, secondaryAddCardInfo, createAddCardListener(promise));
            } else {
                cardManager.addCard(addCardInfo, createAddCardListener(promise));
            }
        } catch (Exception e) {
            logDebug("addToSamsungPay.Exception" + e.getMessage());
            try {
                promise.reject("Exception error", e.toString());
            } catch (Exception e1) {
                e1.printStackTrace();
            }
        }

    }

    private AddCardListener createAddCardListener(Promise promise) {
        return new AddCardListener() {
            @Override
            public void onSuccess(int status, Card card) {
                try {
                    logDebug("addToSamsungPay.onSuccess.status: " + status + ", card:" + card);
                    promise.resolve("onSuccess callback is called" + status + "Cards" + card);
                } catch (Exception ex) {
                    ex.printStackTrace();
                }
            }

            @Override
            public void onFail(int error, Bundle errorData) {
                try {
//                check some extra error codes in the errorData bundle
//                such as SamsungPay.EXTRA_ERROR_REASON or SamsungPay.EXTRA_REQUEST_ID (if provided).
                    String extraErrorData = errorData.getString(SpaySdk.EXTRA_ERROR_REASON);
                    String extraIdErrorData = errorData.getString(SpaySdk.EXTRA_REQUEST_ID);
                    logDebug("addToSamsungPay.onFail.error " + error);
                    logDebug("addToSamsungPay.onFail.errorData: " + String.valueOf(errorData));
                    logDebug("addToSamsungPay.onFail.extraIdErrorData: " + String.valueOf(extraIdErrorData));
                    logDebug("addToSamsungPay.onFail.extraErrorData: " + String.valueOf(extraErrorData));

                    logError("onFail error", "errorCode: " + error);
                    logError("onFail errorData", String.valueOf(errorData));
                    logError("onFail extraIdErrorData", String.valueOf(extraIdErrorData));
                    logError("onFail extraErrorData", String.valueOf(extraErrorData));

                    promise.reject("onFail error", "errorCode: " + error + " errorData: " + errorData);
                } catch (Exception ex) {
                    ex.printStackTrace();
                }
            }

            @Override
            public void onProgress(int currentCount, int totalCount, Bundle bundleData) {
                logDebug("addToSamsungPay.onProgress: " + currentCount + ", totalCount: " + totalCount);
                logError("QaisEmad", "onProgress callback is called : " + currentCount + " / " + totalCount);
            }
        };
    }

    @ReactMethod
    public void getCardList(
            String serviceId,
            String issuerName,
            Promise callBack) {
        try {

            if (mCardArray.size() > 0) {
                callBack.resolve(mCardArray);
            }

            Bundle cardFilter = new Bundle();
            // Since API level 1.4, cardFilter param is ignored. Partner does not need to use it here.
            // It is retrieved from the Samsung Pay Developers portal
            cardFilter.putString(CardManager.EXTRA_ISSUER_NAME, issuerName);
            Bundle bundle = new Bundle();
            bundle.putString(SamsungPay.PARTNER_SERVICE_TYPE, SamsungPay.ServiceType.APP2APP.toString());
            PartnerInfo partnerInfo = new PartnerInfo(serviceId, bundle);
            CardManager cardManager = new CardManager(getCurrentActivity(), partnerInfo);
            cardManager.getAllCards(cardFilter, new GetCardListener() {
                @Override
                public void onSuccess(List<Card> cards) {
                    try {
                        // Getting card status is success
                        mCards = cards;
                        if (cards == null || cards.isEmpty()) {
                            callBack.reject("No card is found");
                            return;
                        } else {
                            List<String> returnSet = new ArrayList<String>();
                            // Perform operation with card data
                            for (Card s : cards) {
                                logDebug("getCardList.onSuccess.CardId: " + s.getCardId() + "CardStatus " + s.getCardStatus());                                logError("onFail error", "CardId: " + s.getCardId() + "CardStatus " + s.getCardStatus());
                                // Get Extra card data
                                if (s.getCardInfo() != null) {
                                    String last4FPan = s.getCardInfo().getString(CardManager.EXTRA_LAST4_FPAN);
                                    returnSet.add(last4FPan);
                                }
                            }
                            String[] returnArray = new String[returnSet.size()];
                            returnArray = returnSet.toArray(returnArray);

                            WritableArray promiseArray = Arguments.createArray();
                            mCardArray = promiseArray;
                            for (int i = 0; i < returnArray.length; i++) {
                                promiseArray.pushString(returnArray[i]);
                            }

                            callBack.resolve(promiseArray);
                        }
                    } catch (Exception ex) {
                        ex.printStackTrace();
                    }
                }

                @Override
                public void onFail(int error, Bundle errorData) {
                    try {
                        logDebug("getCardList.onFail.error: " + error + ", errorData: " + String.valueOf(errorData));
                        // Getting card status is failed
                        String msg = "error: " + String.valueOf(error) + "errorData " + String.valueOf(errorData);
                        logError("onFail error", msg);
                        callBack.reject("onFail error", msg);
                    } catch (Exception ex) {
                        ex.printStackTrace();
                    }
                }
            });
        } catch (Exception e) {
            try {
                logDebug("getCardList.catch: " + e.getMessage());
                String msg = "error: " + String.valueOf(e);
                callBack.reject("Exception error", msg);
            } catch (Exception ex) {
                ex.printStackTrace();
            }
        }
    }
}
