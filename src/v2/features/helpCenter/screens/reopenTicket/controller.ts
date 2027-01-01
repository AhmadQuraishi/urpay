import { useState, useCallback } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import API from 'src/api';
import { SetToast } from 'urpay/redux/redux.actions';
import { HELP_CENTER_ROUTES } from '../../routes/constants';
import { REOPRN_REASONS } from 'src/features/helpCenter&Support/constants';
import { IDropDownOption } from 'src/v2/components/organisms/form/dropDownListField';

interface RouteParams {
    ticketNumber: string;
    onRefresh?: () => void;
}

const useController = () => {
    const { t } = useTranslation();
    const dispatch = useDispatch();
    const navigation = useNavigation<any>();
    const route = useRoute();
    const params = route.params as RouteParams;

    const [selectedReason, setSelectedReason] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    // Reopen reason options
    const reasonOptions = [
        {
            label: t('Help.ReopenDetails.Option1'),
            value: REOPRN_REASONS.ACCOUNT_NOT_ACTIVE,
        },
        {
            label: t('Help.ReopenDetails.Option2'),
            value: REOPRN_REASONS.AMOUNT_NOT_REFUNDED,
        },
        {
            label: t('Help.ReopenDetails.Option3'),
            value: REOPRN_REASONS.AMOUNT_NOT_RECEIVED,
        },
        {
            label: t('Help.ReopenDetails.Option4'),
            value: REOPRN_REASONS.TECHNICAL_ISSUE,
        },
    ];

    // Handle reason selection
    const onSelectReason = useCallback((option: string) => {
        setSelectedReason(option);
    }, []);

    // Handle close/go back
    const handleClose = useCallback(() => {
        navigation.goBack();
    }, [navigation]);

    // Handle reopen ticket
    const handleReopen = useCallback(async () => {
        if (!selectedReason) return;

        setLoading(true);
        try {
            const response = await API.API_Calls.HelpCenterAndSupport.reopenTicket({
                caseNumber: params?.ticketNumber,
                description: selectedReason,
            });

            if (response.withError === true) {
                dispatch(
                    SetToast(
                        API.getErrorMessage(response?.body?.header?.status?.code),
                        'danger'
                    )
                );
            } else {
                dispatch(SetToast(t('Help.Reopen.SuccessMsg'), 'success'));
                params?.onRefresh?.();
                navigation.navigate(HELP_CENTER_ROUTES.TICKETS_HISTORY);
            }
        } catch (e: any) {
            dispatch(SetToast(API.getErrorMessage(e?.errorCode), 'danger'));
        } finally {
            setLoading(false);
        }
    }, [selectedReason, params, dispatch, t, navigation]);

    // Check if reopen button should be enabled
    const isReopenDisabled = !selectedReason;

    return {
        reasonOptions,
        selectedReason,
        loading,
        isReopenDisabled,
        onSelectReason,
        handleClose,
        handleReopen,
    };
};

export default useController;
