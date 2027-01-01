import { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import Clipboard from '@react-native-clipboard/clipboard';
import API from 'src/api';
import { SetToast } from 'urpay/redux/redux.actions';
import { HELP_CENTER_ROUTES } from '../../routes/constants';
import { TICKET_STATUS, REOPRN_REASONS } from 'src/features/helpCenter&Support/constants';
import { BottomSheetRef } from 'src/v2/components/organisms/bottomSheet';

export interface TicketDetails {
    Ticket: string;
    Date: string;
    Status: string;
    ServiceCategory: string;
    TransactionReference?: string;
    BenificiaryName?: string;
    Description?: string;
    ClassificationCode?: string;
    TransactionAmount?: number;
    CardNumber?: string;
    CardType?: string;
    CardProductType?: string;
    LatestReopenReason?: string;
    CaseType?: string;
    ClosureNotes?: string;
    InitialClosureNote?: string;
    FinalClosureNote?: string;
}

interface RouteParams {
    ticketId: string;
    status?: string;
    onRefresh?: () => void;
}

const useController = () => {
    const { t } = useTranslation();
    const dispatch = useDispatch();
    const navigation = useNavigation<any>();
    const route = useRoute();
    const params = route.params as RouteParams;

    const [loading, setLoading] = useState(true);
    const [isCanceling, setIsCanceling] = useState(false);
    const [ticketDetails, setTicketDetails] = useState<TicketDetails | null>(null);
    const [hiveTrigger, setHiveTrigger] = useState(false);

    const cancelSheetRef = useRef<BottomSheetRef>(null);
    const reopenSheetRef = useRef<BottomSheetRef>(null);
    // Fetch ticket details on mount
    const getTicketDetails = useCallback(async () => {
        setLoading(true);
        try {
            const response = await API.API_Calls.HelpCenterAndSupport.getTicketDetails(
                params?.ticketId as any
            );

            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
            } else {
                const caseRecord = response.body?.body?.caseRecords?.[0];
                if (caseRecord) {
                    // Convert array format to object if needed
                    if (Array.isArray(caseRecord)) {
                        const obj: any = {};
                        caseRecord.forEach((item: { key: string; value: any }) => {
                            obj[item.key] = item.value;
                        });
                        setTicketDetails(obj);
                    } else {
                        setTicketDetails(caseRecord);
                    }
                }
            }
        } catch (e: any) {
            if (e?.errorCode === 'E219030') {
                // No records found
                setTicketDetails(null);
            }
            dispatch(SetToast(API.getErrorMessage(e?.errorCode), 'danger'));
        } finally {
            setLoading(false);
        }
    }, [params?.ticketId, dispatch]);

    useEffect(() => {
        getTicketDetails();
    }, [getTicketDetails]);

    // Copy ticket number to clipboard
    const handleCopyTicketNumber = useCallback(() => {
        if (ticketDetails?.Ticket) {
            Clipboard.setString(ticketDetails.Ticket);
            dispatch(SetToast(t('Help.MyTicket.SuccessMsg'), 'success'));
        }
    }, [ticketDetails?.Ticket, dispatch, t]);

    // Copy transaction number to clipboard
    const handleCopyTransactionNumber = useCallback(() => {
        if (ticketDetails?.TransactionReference) {
            Clipboard.setString(ticketDetails.TransactionReference);
            dispatch(SetToast(t('transfer.messages.10'), 'success'));
        }
    }, [ticketDetails?.TransactionReference, dispatch, t]);

    // Cancel ticket sheet handlers
    const openCancelSheet = useCallback(() => {
        cancelSheetRef.current?.open();
    }, []);

    const closeCancelSheet = useCallback(() => {
        cancelSheetRef.current?.close();
    }, []);

    // Cancel ticket API call
    const handleCancelTicket = useCallback(async () => {
        if (!ticketDetails?.Ticket) return;

        setIsCanceling(true);
        try {
            const response = await API.API_Calls.HelpCenterAndSupport.cancelTicket({
                caseNumber: ticketDetails.Ticket,
            });

            if (response.withError === true) {
                dispatch(
                    SetToast(
                        API.getErrorMessage(response?.header?.status?.description),
                        'danger'
                    )
                );
            } else {
                closeCancelSheet();
                dispatch(SetToast(t('Help.CancelTicket.SuccessMsg'), 'success'));
                getTicketDetails();
                params?.onRefresh?.();
            }
        } catch (e: any) {
            dispatch(SetToast(API.getErrorMessage(e?.errorCode), 'danger'));
        } finally {
            setIsCanceling(false);
        }
    }, [ticketDetails?.Ticket, dispatch, t, closeCancelSheet, getTicketDetails, params]);

    // Reopen modal handlers
    const openReopenModal = useCallback(() => {
        reopenSheetRef.current?.open();
    }, []);

    const closeReopenModal = useCallback(() => {
    }, []);

    // Navigate to reopen reason selection screen
    const handleReopenConfirm = useCallback(() => {
        closeReopenModal();
        navigation.navigate(HELP_CENTER_ROUTES.reopenTicekt, {
            ticketNumber: ticketDetails?.Ticket,
            onRefresh: () => {
                getTicketDetails();
                params?.onRefresh?.();
            },
        });
    }, [navigation, ticketDetails?.Ticket, closeReopenModal, getTicketDetails, params]);

    // Check if cancel button should be visible
    const showCancelButton = ticketDetails?.Status === TICKET_STATUS.Created ||
        ticketDetails?.Status === TICKET_STATUS.Processing;

    // Check if reopen button should be visible
    const showReopenButton = ticketDetails?.Status === TICKET_STATUS.Resolved;


    // Check if ticket has card details
    const hasCardDetails = ticketDetails?.CardNumber || ticketDetails?.CardType;

    // Check if ticket has transaction details
    const hasTransactionDetails = ticketDetails?.TransactionReference &&
        ticketDetails?.BenificiaryName;

    // Navigate back
    const handleGoBack = useCallback(() => {
        navigation.goBack();
    }, [navigation]);

    // Handle rate service - trigger Hive survey
    const handleRateService = useCallback(() => {
        setHiveTrigger(true);
    }, []);

    return {
        loading,
        ticketDetails,
        isCanceling,
        cancelSheetRef,
        showCancelButton,
        showReopenButton,
        hasCardDetails,
        hasTransactionDetails,
        reopenSheetRef,
        handleCopyTicketNumber,
        handleCopyTransactionNumber,
        openCancelSheet,
        closeCancelSheet,
        handleCancelTicket,
        openReopenModal,
        closeReopenModal,
        handleReopenConfirm,
        handleGoBack,
        getTicketDetails,
        hiveTrigger,
        setHiveTrigger,
        handleRateService,
    };
};

export default useController;
