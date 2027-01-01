import { useCallback } from 'react';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import Clipboard from '@react-native-clipboard/clipboard';
import { useDispatch } from 'react-redux';
import { SetToast } from 'urpay/redux/redux.actions';
import { HELP_CENTER_ROUTES } from '../../routes/constants';

type SuccessRouteParams = {
    caseNumber: string;
};

const useController = () => {
    const navigation = useNavigation<any>();
    const route = useRoute<RouteProp<{ params: SuccessRouteParams }, 'params'>>();
    const { t } = useTranslation();
    const dispatch = useDispatch();
    const { caseNumber } = route.params || {};

    const onPressDone = useCallback(() => {
        navigation.popToTop();
    }, [navigation]);

    const onPressViewTickets = useCallback(() => {
        navigation.navigate(HELP_CENTER_ROUTES.ticketDetails, { ticketId: caseNumber });
    }, [navigation, caseNumber]);

    const handleCopy = useCallback(() => {
        if (caseNumber) {
            Clipboard.setString(caseNumber);
            dispatch(SetToast(t('Help.MyTicket.SuccessMsg'), 'success'));
        }
    }, [caseNumber, dispatch, t]);

    return {
        caseNumber,
        onPressDone,
        onPressViewTickets,
        handleCopy
    };
};

export default useController;
