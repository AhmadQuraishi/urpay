import { useTheme } from "src/Theme/useTheme";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { PrivateRoutes } from "src/v2/routes/RoutesList";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { useTopupContext } from "../../../../context/topupContext";
import API from "src/api";
import { getSavedCards } from "urpay/redux/redux.selectors/SavedCards.selectors";
import { useDispatch, useSelector } from "react-redux";
import { getUserWallets } from "urpay/redux/redux.selectors";
import { SetToast } from "urpay/redux/redux.actions";
import { InfoModelRef } from "src/v2/components/templates/sheets/infoModal";
import { mmkvStorage } from "src/hooks";
import { Util } from "src/util";

const useController = () => {
    const navigation = useNavigation();
    const { setRoute, setAutoTopupDetails, autoTopupDetails, setIsAutoTopup, setCardInfo, setAutoTopupAmountRange } = useTopupContext();
    const savedCards = useSelector(getSavedCards);
    const userWallets = useSelector(getUserWallets);
    const [loading, setLoading] = useState(false);
    const [lowBalanceReminderData, setLowBalanceReminderData] = useState<any>(null);
    const [modalType, setModalType] = useState<'AUTO_TOPUP' | 'ALERT' | null>(null);
    const dispatch = useDispatch();  
    const [submitting, setSubmitting] = useState(false);  
    const infoModalRef = useRef<InfoModelRef>(null);


    const getAutoTopupDetails = useCallback(async () => {
        try {
            setLoading(true);
            const response = await API.API_Calls.TopUp.GetAutoTopupDetails();
            if (response?.withError) {
                throw response;
            }
            if(response?.body) {
                setAutoTopupAmountRange({
                    minWalletAmountLimit: response?.body?.minWalletAmountLimit,
                    maxWalletAmountLimit: response?.body?.maxWalletAmountLimit,
                    minAutoTopupAmountLimit: response?.body?.minAutoTopupAmountLimit,
                    maxAutoTopupAmountLimit: response?.body?.maxAutoTopupAmountLimit,
                });

            }
            if (response?.body?.cardAutoTopUp?.autoTopupAmount) {
                // Store the full response including limits
                setAutoTopupDetails({ 
                    ...response?.body.cardAutoTopUp,

                });
            }
        } catch (error: any) {
            setLoading(false);
            console.error('getAutoTopupDetailsError --->', error);
        } finally {
            setLoading(false);
        }
    }, []);

    const getLowBalanceReminderData = useCallback(async () => {
        try {
            const response = await API.API_Calls.TopUp.GetTopupReminderNotification({
                walletNumber: userWallets[0]?.id,
            });
            if (response?.withError) {
                throw response;
            }
            setLowBalanceReminderData(response.body);
        } catch (error: any) {
            console.error('getLowBalanceReminderDataError --->', error);
        }
    }, [userWallets]);

    useFocusEffect(
        useCallback(() => {
            getAutoTopupDetails();
            getLowBalanceReminderData();
        }, [getAutoTopupDetails, getLowBalanceReminderData])
    );

    const checkHasLowBalanceAlert = useCallback(() => {
        console.log('lowBalanceReminderData --->', lowBalanceReminderData);
        return (
            lowBalanceReminderData?.isNotificationEnabled === true &&
            lowBalanceReminderData?.userMinBalance > 0
        );
    }, [lowBalanceReminderData]);

        const checkHasAutoTopup = useCallback(() => {
            return !!autoTopupDetails && autoTopupDetails?.isCardAutoTopupEnabled;
        }, [autoTopupDetails]);

 

    const handleDiscardModal = useCallback(() => {
        setModalType(null);
    }, []);

    const data: any[] = useMemo(() =>
        [{
            id: '1',
            title: { key: 'neoC&P.MoneySetting.Option1' },
            subtitle: { key: 'neoC&P.MoneySetting.Des1' },
            avatar: {
                iconName: 'topupAuto#revamp',
                size: 'small'
            },
        },
        {
            id: '2',
            title: { key: 'neoC&P.MoneySetting.Option2' },
            subtitle: { key: 'neoC&P.MoneySetting.Des2' },
            avatar: {
                iconName: 'topupLowBalance#revamp',
                size: 'small'
            },
        }]
        , []);

    const onItemPress = useCallback(async (id: string) => {
        setRoute(PrivateRoutes.TOPUP.SETTINGS);
        switch (id) {
            case '1':
                {
                    if (autoTopupDetails && autoTopupDetails?.isCardAutoTopupEnabled) {
                        const card = savedCards.find((card) => card.savedCardId === autoTopupDetails?.cardId );
                        setCardInfo({
                            cardId: autoTopupDetails?.cardId,
                            cardNumber: card?.maskedCardNumber,
                            cardAlias: card?.cardAlias,
                            cardHolderName: card?.cardHolderName,
                            expiryDate: card?.expiry,
                            isPrimary: card?.isPrimary,
                            isMitEnabled: card?.isMitEnabled,
                            saveCardFlag: card?.saveCardFlag,
                        });
                        (navigation as any).navigate(PrivateRoutes.AUTO_TOPUP.SETTINGS as never);
                    } else {
                        // Check if user has low balance alert
                        if (checkHasLowBalanceAlert()) {
                            setModalType('AUTO_TOPUP');
                            infoModalRef.current?.open();
                        } else {
                            // Check if user has been onboarded to auto topup tutorial
                            const isOnboarded = mmkvStorage.getBoolean(
                                Util.Constants.MMKV_KEYS.AUTO_TOPUP_ONBOARDED
                            );
                            if (!isOnboarded) {
                                // Navigate to tutorial first
                                (navigation as any).navigate(PrivateRoutes.AUTO_TOPUP.TUTORIAL as never);
                            } else {
                                setIsAutoTopup(true);
                                const hasSaved = Array.isArray(savedCards) && savedCards.length > 0;
                                if (hasSaved) {
                                    (navigation as any).navigate(PrivateRoutes.TOPUP.SELECT_CARD as never);
                                } else {
                                    (navigation as any).navigate(PrivateRoutes.TOPUP.SCAN_CARD as never);
                                }
                            }
                        }
                    }

                }
                break;
            case '2':
                // Check if user has auto topup
                if (checkHasAutoTopup()) {
                    setModalType('ALERT');
                    infoModalRef.current?.open();
                } else {
                    // Navigate to low balance alert settings if already configured, otherwise to balance limit
                    if (checkHasLowBalanceAlert()) {
                        navigation.navigate(PrivateRoutes.TOPUP.LOW_BALANCE_ALERT.SETTINGS as never);
                    } else {
                        navigation.navigate(PrivateRoutes.TOPUP.LOW_BALANCE_ALERT.BALANCE_LIMIT as never);
                    }
                }
                break;
        }
    }, [autoTopupDetails, savedCards, checkHasLowBalanceAlert, checkHasAutoTopup, navigation, setIsAutoTopup, setCardInfo, setRoute]);

    const handleContinueToAutoTopup = useCallback(async () => {
        try {
            setSubmitting(true);
            setModalType(null);
            
            // Disable low balance alert first
            const response = await API.API_Calls.TopUp.UpdateTopupReminder({
                walletNumber: userWallets[0]?.id,
                isNotificationEnabled: false,
                userMinimumBalance: lowBalanceReminderData?.userMinBalance || 0,
            });
            
            if (response.withError) {
                throw response;
            }
            
            // Refresh data
            await getLowBalanceReminderData();
            
            // Then proceed to auto topup setup
            // Check if user has been onboarded to auto topup tutorial
            const isOnboarded = mmkvStorage.getBoolean(
                Util.Constants.MMKV_KEYS.AUTO_TOPUP_ONBOARDED
            );
            if (!isOnboarded) {
                // Navigate to tutorial first
                (navigation as any).navigate(PrivateRoutes.AUTO_TOPUP.TUTORIAL as never);
            } else {
                setIsAutoTopup(true);
                const hasSaved = Array.isArray(savedCards) && savedCards.length > 0;
                if (hasSaved) {
                    (navigation as any).navigate(PrivateRoutes.TOPUP.SELECT_CARD as never);
                } else {
                    (navigation as any).navigate(PrivateRoutes.TOPUP.SCAN_CARD as never);
                }
            }
        } catch (error: any) {
            console.error('handleContinueToAutoTopupError --->', error);
            dispatch(SetToast(API.getErrorMessage(error.errorCode), 'danger'));
        } finally {
            setSubmitting(false);
        }
    }, [navigation, savedCards, setIsAutoTopup, userWallets, lowBalanceReminderData, getLowBalanceReminderData, dispatch]);

    // REPLACE handleContinueToAlert with this:
    const handleContinueToAlert = useCallback(async () => {
        try {
            setSubmitting(true);
            setModalType(null);
            
            // Disable auto topup first
            const response = await API.API_Calls.TopUp.UpdateAutoTopup({
                isCardAutoTopupEnabled: false,
            } as any);
            
            if (response.withError) {
                throw response;
            }
            
            // Refresh data
            await getAutoTopupDetails();
            
            // Then proceed to low balance alert setup
            if (checkHasLowBalanceAlert()) {
                navigation.navigate(PrivateRoutes.TOPUP.LOW_BALANCE_ALERT.SETTINGS as never);
            } else {
                navigation.navigate(PrivateRoutes.TOPUP.LOW_BALANCE_ALERT.BALANCE_LIMIT as never);
            }
        } catch (error: any) {
            console.error('handleContinueToAlertError --->', error);
            dispatch(SetToast(API.getErrorMessage(error.errorCode), 'danger'));
        } finally {
            setSubmitting(false);
        }
    }, [navigation, checkHasLowBalanceAlert, getAutoTopupDetails, dispatch]);

    
    return {
        data,
        onItemPress,
        loading,
        modalType,
        handleContinueToAutoTopup,
        handleContinueToAlert,
        handleDiscardModal,
        submitting,
        infoModalRef
    }
}

export default useController;