import { useCallback, useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import API from 'urpay/api';
import { Util } from 'urpay/utils';
import { SetToast } from 'urpay/redux/redux.actions';
import {
    getUserConsumerId,
    getUserShowName,
    getUserShowProfilePic,
    getUserProfilePicPath,
    getUserAllowQRCodePaymentBeforeLogin,
    getUserPreferredLanguage,
} from 'urpay/redux/redux.selectors';
import { PrivateRoutes, PublicRoutes } from 'src/v2/routes/RoutesList';
import { BottomSheetRef } from 'src/v2/components/organisms/bottomSheet';
import { InfoModelRef } from 'src/v2/components/templates/sheets/infoModal';
import { ICellViewProps } from 'src/v2/components/molecules/cellView';
import { useTheme } from 'src/Theme/useTheme';
import AppContext from 'urpay/utils/AppContext';
import { getUniqueIdSync } from 'react-native-device-info';
import { APIResponseType } from 'urpay/types';
import {setSessionId} from "src/util/fhp.ts";

const useController = () => {
    const dispatch = useDispatch();
    const navigation = useNavigation<any>();
    const { t } = useTranslation();

    const consumerId = useSelector(getUserConsumerId);
    const showName = useSelector(getUserShowName);
    const showProfilePic = useSelector(getUserShowProfilePic);
    const profilePicPath = useSelector(getUserProfilePicPath);
    const allowQRCodePaymentBeforeLogin = useSelector(getUserAllowQRCodePaymentBeforeLogin);
    const preferredLanguage = useSelector(getUserPreferredLanguage);

    const [isFaceIdEnabled, setIsFaceIdEnabled] = useState(false);
    const [isShowMyNameEnabled, setIsShowMyNameEnabled] = useState(showName ?? false);
    const [isShowMyProfilePicEnabled, setIsShowMyProfilePicEnabled] = useState(showProfilePic ?? false);
    const [isLoading, setIsLoading] = useState(false);

    const { AppStylesV2 } = useTheme();

    // Re-check biometric status whenever screen gains focus
    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {
            checkIfBioEnabled();
        });
        return unsubscribe;
    }, [navigation]);

    // Sync Redux state with local state
    useEffect(() => {
        setIsShowMyNameEnabled(showName ?? false);
        setIsShowMyProfilePicEnabled(showProfilePic ?? false);
    }, [showName, showProfilePic]);




    const ref = useRef<BottomSheetRef>(null);
    const unlinkDeviceModalRef = useRef<InfoModelRef>(null);
    const [isUnlinking, setIsUnlinking] = useState(false);

    const callCustomerSupport = useCallback(() => {
        Util.Functions.callCustomerSupport(dispatch);
    }, [dispatch]);

    const handlePrimaryButtonPress = useCallback(() => {
        callCustomerSupport();
    }, [callCustomerSupport]);

    // Navigate to the Data Management flow under Help Center
    const navigateToDataManagement = useCallback(() => {
        navigation.navigate(PrivateRoutes.PROFILE.DATA.DASHBOARD);
    }, [navigation]);

    /**
     * Deregisters the device and ends the session. Unlike logging out, the user
     * has to register again on the next launch and an unlink SMS is sent.
     */
    const unlinkDevice = useCallback(async () => {
        setIsUnlinking(true);
        try {
            const poi = AppContext.get(Util.Constants.ASYNC_STORAGE_KEYS.POI, true);
            const response = await API.API_Calls.Authentication.removeDevice({
                poiNumber: poi,
                removalType: 'TRUSTED',
                deviceId: getUniqueIdSync(),
            });

            if (
                !response.withError ||
                response.errorCode !== API.CONSTANTS.ERRORS.SAS_DECLINED
            ) {
                dispatch(SetToast(t('profile.messages.2'), 'success'));
            }

            await removeAsync(response);
        } catch (e: any) {
            console.error(e);
            await removeAsync(e);
            dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger', false));
        }
        setIsUnlinking(false);
        // no-op once the logout has torn the private stack down
        unlinkDeviceModalRef.current?.close();
    }, [dispatch, t]);

    const removeAsync = async (response: APIResponseType) => {
        await Util.SharedProcess.Logout();
        try {
            const isFhpEnabled = Util.RemoteConfig.isFhpEnabled();
            if (isFhpEnabled) {
                setSessionId('', (e) => console.error('unlinkDevice-FHP:', e));
            }
        } catch (e) {
            console.error('unlinkDevice-fhp', e);
        }
        if (
            response.withError === true &&
            response.errorCode === API.CONSTANTS.ERRORS.SAS_DECLINED
        ) {
            dispatch(
                SetToast(API.getErrorMessage(response.errorCode), 'danger', true)
            );
        } else {
            dispatch(SetToast(t('general.messages.22'), 'success'));
        }
        navigation.navigate(PublicRoutes.AUTHENTICATION.LANDING_AUTHENTICATION);
    };

    const data: ICellViewProps[] = [
        {
            id: '1',
            title: {key:'ResetPIN.Button'},
            avatar: {
                iconName: 'changePasscode#revamp',
                fill: AppStylesV2.neutrals_400,
                backgroundColor: AppStylesV2.background_light,
                size: 'small'
            },
            onPress: (id: string, item: any) => {
                navigation.navigate(PrivateRoutes.MORENAV.SETTINGS.CHANGE_PASS_CODE);
            },
            withArrow: true,
        },
        {
            id: '2',
            title: {key:'UnlinkDevice.Button'},
            avatar: {
                iconName: 'unlink#revamp',
                stroke: AppStylesV2.neutrals_400,
                backgroundColor: AppStylesV2.background_light,
                size: 'small'
            },
            onPress: (id: string, item: any) => {
                unlinkDeviceModalRef.current?.open();
            },
            withArrow: true,
        },
        {
            id: '3',
            title: {key:'DataManagement.Button'},
            avatar: {
                iconName: 'ManageYourData',
                fill: AppStylesV2.neutrals_400,
                backgroundColor: AppStylesV2.background_light,
                size: 'small'
            },
            onPress: (id: string, item: any) => {
                navigateToDataManagement();
            },
            withArrow: true,
        },
        {
            id: '4',
             title: {key:'CloseWallet.Button'},
            avatar: {
                iconName: 'closeWallet#revamp',
                fill: AppStylesV2.neutrals_400,
                backgroundColor: AppStylesV2.background_light,
                size: 'small'
            },
            onPress: (id: string, item: any) => {
                ref.current?.open();
            },
            withArrow: true,
        },
    ];

    const checkIfBioEnabled = async () => {
        const bioValue = await AsyncStorage.getItem(Util.Constants.ASYNC_STORAGE_KEYS.BIO);
        setIsFaceIdEnabled(bioValue === 'true');
    };

    const toggleFaceId = useCallback(async (value: boolean) => {
        if (value === false) {
            // Disable biometric
            console.log('Disabling biometric');
            await Util.Functions.ResetBio();
            await AsyncStorage.removeItem(Util.Constants.ASYNC_STORAGE_KEYS.BIO);
            setIsFaceIdEnabled(false);
        } else {
            // Check if device supports biometric
            const isBioSupported = await Util.Functions.IsDeviceSupportBio();
            if (!isBioSupported) {
                Util.Functions.Alert(
                    t('authentication.enableBio'),
                    t('authentication.messages.20'),
                    '3',
                    t('general.ok'),
                    '',
                    () => { }
                );
            } else {
                // Navigate to passcode screen to enable biometric
                navigation.navigate(PrivateRoutes.MORENAV.SETTINGS.ENABLE_BIOMETRIC);
            }
        }
    }, [navigation, t]);

    const updateSettings = async (type: 'showName' | 'showProfilePic', value: boolean) => {
        setIsLoading(true);
        const oldShowName = isShowMyNameEnabled;
        const oldShowProfilePic = isShowMyProfilePicEnabled;

        // Optimistic update
        if (type === 'showName') {
            setIsShowMyNameEnabled(value);
        } else {
            setIsShowMyProfilePicEnabled(value);
        }

        try {
            const response = await API.API_Calls.ConsumerMng.updateProfileSettings({
                consumerId: consumerId,
                showProfilePicture: type === 'showProfilePic' ? value : isShowMyProfilePicEnabled,
                showName: type === 'showName' ? value : isShowMyNameEnabled,
                preferredLanguage: preferredLanguage?.toUpperCase() || 'EN',
                profilePicture: profilePicPath,
                allowPushNotifications: true,
                allowQRPaymentBeforeLogin: allowQRCodePaymentBeforeLogin,
            } as any);

            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                // Revert optimistic update
                if (type === 'showName') {
                    setIsShowMyNameEnabled(oldShowName);
                } else {
                    setIsShowMyProfilePicEnabled(oldShowProfilePic);
                }
            } else {
                await Util.SharedProcess.GetConsumerDetails(consumerId);
                if (type === 'showProfilePic') {
                    dispatch(
                        SetToast(
                            value ? t('profile.showPersonalPic') : t('profile.hidePersonalPic'),
                            'success'
                        )
                    );
                } else if (type === 'showName') {
                    dispatch(
                        SetToast(
                            value ? t('profile.showPersonalName') : t('profile.hidePersonalName'),
                            'success'
                        )
                    );
                }
            }
        } catch (e: any) {
            dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
            // Revert optimistic update
            if (type === 'showName') {
                setIsShowMyNameEnabled(oldShowName);
            } else {
                setIsShowMyProfilePicEnabled(oldShowProfilePic);
            }
        }
        setIsLoading(false);
    };

    const toggleShowName = useCallback((value: boolean) => {
        updateSettings('showName', value);
    }, [consumerId, isShowMyProfilePicEnabled, preferredLanguage, profilePicPath, allowQRCodePaymentBeforeLogin]);

    const toggleShowProfilePic = useCallback((value: boolean) => {
        updateSettings('showProfilePic', value);
    }, [consumerId, isShowMyNameEnabled, preferredLanguage, profilePicPath, allowQRCodePaymentBeforeLogin]);

    return {
        isFaceIdEnabled,
        isShowMyNameEnabled,
        isShowMyProfilePicEnabled,
        isLoading,
        toggleFaceId,
        toggleShowName,
        toggleShowProfilePic,
        ref,
        data,
        handlePrimaryButtonPress,
        unlinkDeviceModalRef,
        unlinkDevice,
        isUnlinking,
    };
};

export default useController;
