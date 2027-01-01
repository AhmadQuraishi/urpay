import {IChoiceBarProps, IChoiceChipProps} from 'src/v2/components/organisms/choiceBar';
import {useMemo, useState, useEffect, useCallback, useRef} from 'react';
import {useSelector, useDispatch} from 'react-redux';
import {getUserConsumerId} from 'urpay/redux/redux.selectors';
import {SetToast} from 'urpay/redux/redux.actions';
import useInviteLink from './hooks/useInviteLink';
import API from 'urpay/api';
import Clipboard from '@react-native-clipboard/clipboard';
import {useTranslation} from 'react-i18next';
import {Util} from 'urpay/utils';
import {Linking} from 'react-native';
import {TermsAndConditions} from 'src/v2/constants/termsAndConditions';
import {InfoModelRef} from 'src/v2/components/templates/sheets/infoModal';

const useInviteAndEarnController = () => {
    const { t } = useTranslation();
    const dispatch = useDispatch();
    const userConsumerId = useSelector(getUserConsumerId);

    // Refs
    const shareModalRef = useRef<InfoModelRef>(null);

    // Invite link
    const { link, error: linkError } = useInviteLink(userConsumerId);
    const isBranchIOEntitled = useMemo(() => Util.Functions.isBranchIOEntitled(), []);

    // State
    const [referralCode, setReferralCode] = useState<string | null>(null);
    const [earnedAmount, setEarnedAmount] = useState<number>(0);
    const [registeredUsers, setRegisteredUsers] = useState<number>(0);
    const [loading, setLoading] = useState<boolean>(true);
    const [selectedTabIndex, setSelectedTabIndex] = useState<number>(0);
    const [shouldCaptureQR, setShouldCaptureQR] = useState<boolean>(false);

    useEffect(() => {
        if (!isBranchIOEntitled) {
            setSelectedTabIndex(0);
        }
    }, [isBranchIOEntitled]);

    // Tab chips
    const chipsList: IChoiceChipProps<any>[] = useMemo(
        () => {
            const tabs: IChoiceChipProps<any>[] = [
                {
                    label: { key: 'Referral.AdultRef.Tab1' },
                    payload: 'invite',
                },
                {
                    label: { key: 'Referral.AdultRef.Tab2' },
                    payload: 'referral',
                },
            ];

            return  tabs ;
        },
        [isBranchIOEntitled],
    );

    // Show link error toast
    useEffect(() => {
        if (linkError) {
            dispatch(SetToast(linkError, 'warning'));
        }
    }, [linkError, dispatch]);

    // Generate referral code
    const generateReferralCode = useCallback(async () => {
        try {
            const response = await API.API_Calls.Transfers.referralCodeGenerate({
                purpose: 'Referral_gift',
            });
            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
            } else {
                setReferralCode(response.body?.referralCode);
            }
        } catch (error: any) {
            dispatch(SetToast(API.getErrorMessage(error?.errorCode), 'danger'));
        }
    }, [dispatch]);

    // Fetch referral details (earnings)
    const fetchReferralDetails = useCallback(async () => {
        setLoading(true);
        try {
            const response = await API.API_Calls.Transfers.referralGiftsHistory({
                latestOnly: true,
            } as any);
            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
            } else {
                setEarnedAmount(response.body?.totalRefererGiftsAmount || 0);
                setRegisteredUsers(response.body?.totalRefererGiftsCount || 0);
            }
        } catch (error: any) {
            dispatch(SetToast(API.getErrorMessage(error?.errorCode), 'danger'));
        } finally {
            setLoading(false);
        }
    }, [dispatch]);

    // Initialize data
    useEffect(() => {
        generateReferralCode();
        fetchReferralDetails();
    }, [generateReferralCode, fetchReferralDetails]);

    // Copy link to clipboard
    const onCopyLink = useCallback(() => {
        if (link) {
            Clipboard.setString(link);
            dispatch(SetToast(t('InviteFriend.linkCopied'), 'success'));
        }
    }, [link, dispatch, t]);

    // Copy referral code to clipboard
    const onCopyCode = useCallback(() => {
        if (referralCode) {
            Clipboard.setString(referralCode);
            dispatch(SetToast(t('InviteFriend.CodeCopied'), 'success'));
        } else {
            dispatch(SetToast(t('Referral.KidRef.ErrorMsg'), 'danger'));
        }
    }, [referralCode, dispatch, t]);

    // Open share options modal
    const onShare = useCallback(() => {
        shareModalRef.current?.open();
    }, []);

    // Close share options modal
    const onCloseShareModal = useCallback(() => {}, []);

    // Share invitation text (from modal)
    const onShareInvitation = useCallback(() => {
        if (link) {
            Util.Functions.Share(
                t('InviteFriend.shareMess', { link, code: referralCode })
            );
        }
        onCloseShareModal();
    }, [link, referralCode, t, onCloseShareModal]);

    // Share QR code as image (from modal)
    const onShareQRCode = useCallback(() => {
        setShouldCaptureQR(true);
        onCloseShareModal();
    }, [onCloseShareModal]);

    // Handle captured QR code image
    const onCaptureQRImage = useCallback(
        async (uri: string) => {
            await Util.Functions.ShareImage(
                t('ShareQRCode.Button'),
                uri,
                undefined,
                'Urpay App'
            );
            setShouldCaptureQR(false);
        },
        [t]
    );

    // Share referral code only
    const onShareCode = useCallback(() => {
        if (referralCode) {
            Util.Functions.Share(
                t('InviteFriend.shareReferralCodeMessage', { referralCode })
            );
        }
    }, [referralCode, t]);

    const onTermsPress = useCallback(() => {
        Linking.openURL(TermsAndConditions.InviteAndEarnTermsUrl);
    }, []);

    // Handle tab change
    const onTabPress = useCallback((payload: any) => {
        setSelectedTabIndex(payload === 'invite' ? 0 : 1);
    }, []);

   const filterProps = useMemo<IChoiceBarProps<any> | undefined>(() => isBranchIOEntitled ?
    {
        chipsList: chipsList,
        variant: 'segment',
        initialIndex: selectedTabIndex,
        onPress: onTabPress,
        isFullWidth: true,
    } : undefined, 
    [isBranchIOEntitled]);
  
    return {
        chipsList,
        link,
        referralCode,
        earnedAmount,
        registeredUsers,
        loading,
        onCopyLink,
        onCopyCode,
        onShare,
        onShareCode,
        onTermsPress,
        selectedTabIndex,
        onTabPress,
        isBranchIOEntitled,
        // Share modal
        shareModalRef,
        onCloseShareModal,
        onShareInvitation,
        onShareQRCode,
        shouldCaptureQR,
        onCaptureQRImage,
        filterProps,
    };
};

export default useInviteAndEarnController;
