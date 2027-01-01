import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { useCallback, useEffect } from 'react';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import { useCardsContext } from '../../../../../context';
import { useDispatch } from 'react-redux';
import { SetToast } from 'src/redux/redux.actions';
import { useTranslation } from 'react-i18next';
import {StackActions} from "@react-navigation/core";

interface RouteParams {
    requestId?: string;
    bulkId?: string;
}

const useActivateCardIVRController = () => {
    const navigation = useNavigation();
    const route = useRoute<RouteProp<{ params: RouteParams }, 'params'>>();
    const { onRefresh, getCardDetails, vpan, setOnSuccess } = useCardsContext();
    const dispatch = useDispatch();
    const { t } = useTranslation();

    const { requestId, bulkId } = route.params || {};

    const onSuccess = useCallback(async () => {
        // Refresh card data
        if (onRefresh) {
            await onRefresh();
        }
        // Also refresh individual card details
        if (getCardDetails && vpan) {
            await getCardDetails(vpan);
        }

        dispatch(SetToast(t('cards.messages.cardActivationSuccess'), 'success'));

        // Navigate to success screen (similar to changePinCode)
        (navigation as any).navigate(PrivateRoutes.CARDS.SETTINGS.SUCCESS, {
            messageKey: 'neoC&P.CDig.SuccessMsg',
            iconName: 'thumbUp'
        });
    }, [onRefresh, getCardDetails, vpan, navigation, dispatch, t]);

    const onFailed = useCallback(() => {
        // Clear the onSuccess function to prevent activation when user cancels
        setOnSuccess(() => { });

        // Navigate back to cards dashboard - no error message (aligned with old implementation)
        (navigation as any).navigate(PrivateRoutes.CARDS.CARDS_DASHBOARD);
    }, [setOnSuccess, navigation]);

    const popScreen = useCallback(() => {
        const routes = navigation.getState()?.routes ?? [];
        const dashboardIndex =
            routes.findIndex((x) => x.name === PrivateRoutes.CARDS.CARDS_DASHBOARD) ??
            -1;

        if (dashboardIndex === -1) {
            navigation.dispatch(StackActions.popToTop());
        } else {
            navigation.dispatch(StackActions.pop(routes.length - dashboardIndex));
        }
    }, [navigation]);

    // Clear onSuccess when component unmounts to prevent activation after cancellation
    useEffect(() => {
        return () => {
            setOnSuccess(() => { });
        };
    }, [setOnSuccess]);

    return {
        onSuccess,
        requestId,
        popScreen,
        onFailed,
    };
};

export default useActivateCardIVRController;
