import { useCallback, useMemo, useState, useEffect } from "react";
import { formatDate } from "../../utils/utils";
import moment from "moment";
import { useDispatch } from "react-redux";
import { SetToast } from "urpay/redux/redux.actions";
import API from 'src/api';
import { MusanedPaymentStatusMapping, SalaryHistoryType } from "../../constants";
import { useNavigation, useFocusEffect } from "@react-navigation/core";
import { Navigation } from "../../types";
import { PrivateRoutes as PRV_Routes } from 'src/v2/routes/RoutesList';

const useController = ({ details }) => {
    const dispatch = useDispatch();
    const navigation = useNavigation<Navigation>();

    const [loading, setLoading] = useState(false);
    const [scheduledPaymentDetails, setScheduledPaymentDetails] = useState(details);

    // Fetch updated scheduled payment details
    const fetchScheduledPaymentDetails = useCallback(async () => {
        try {
            setLoading(true);
            const response = await API.API_Calls.Musand.getPaymentsList({
                limit: 100,
                offset: 0,
                featurePaymentType: 'MUSANED',
            });
            
            // Find the updated payment by ID
            const updatedPayment = response?.scheduledPayment?.find(
                (payment: any) => payment.id === details.id
            );
            
            if (updatedPayment) {
                setScheduledPaymentDetails(updatedPayment);
            }
        } catch (e: any) {
            console.error('Error fetching scheduled payment details:', e);
            // Keep using current details if fetch fails
        } finally {
            setLoading(false);
        }
    }, [details.id]);

    // Refresh data when screen comes into focus
    useFocusEffect(
        useCallback(() => {
            fetchScheduledPaymentDetails();
        }, [fetchScheduledPaymentDetails])
    );

    const daysUntilNextPayment = useMemo(() => {
        const today = moment().startOf('day');
        const nextDate = moment(scheduledPaymentDetails?.nextProcessingDate, 'DD-MM-YYYY').startOf('day');

        const diff = nextDate.diff(today, 'days');
        return diff > 0 ? diff : 0;
    }, [scheduledPaymentDetails?.nextProcessingDate]);

    const scheduledCardDetails = useMemo(() => {
        return [
            { id: 'scheduled-next-payment-date-0', title: { key: 'neopMusaned.SchedDets.Label1' }, subtitle: moment(scheduledPaymentDetails?.nextProcessingDate, 'DD-MM-YYYY').format('DD.MM.YYYY') },
            { id: 'scheduled-execution-day-1', title: { key: 'neoMusaned.FullType.Placeholder5' }, subtitle: scheduledPaymentDetails?.monthDay.toLocaleString() },
            { id: 'scheduled-starting-date-2', title: { key: 'neopMusaned.SchedDets.Label3' }, subtitle: moment(scheduledPaymentDetails?.startDate, 'DD-MM-YYYY').format('DD.MM.YYYY') },
            { id: 'scheduled-ending-date-3', title: { key: 'neopMusaned.SchedDets.Label5' }, subtitle: moment(scheduledPaymentDetails?.endDate, 'DD-MM-YYYY').format('DD.MM.YYYY') },
            { id: 'scheduled-number-of-months-4', title: { key: 'neoMusaned.FullType.Placeholder4' }, subtitle: scheduledPaymentDetails?.totalPayments.toLocaleString() },

        ]
    }, [scheduledPaymentDetails]);

    const cancelPayment = useCallback(async () => {
        try {
            setLoading(true);
            await API.API_Calls.Musand.pauseResumePayment({
                action: MusanedPaymentStatusMapping.CANCELLED,
                scheduledPaymentId: scheduledPaymentDetails?.id,
            });
            navigation.navigate(PRV_Routes.MUSAND.EMPLOYEE_SALARY_HISTORY, { chip: SalaryHistoryType.SCHEDULED, index: 1 });
        } catch (e: any) {
            dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        } finally {
            setLoading(false);
        }
    }, [scheduledPaymentDetails?.id]);

    const onEditPress = useCallback(() => {
        navigation.navigate(PRV_Routes.MUSAND.UPDATE_SCHEDULED_PAYMENT, { scheduledDetails: scheduledPaymentDetails });
    }, [navigation, scheduledPaymentDetails])

    return {
        scheduledCardDetails,
        daysUntilNextPayment,
        cancelPayment,
        onEditPress,
        scheduledPaymentDetails,
        loading
    }
}

export default useController;