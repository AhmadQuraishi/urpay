import { useCallback, useMemo } from "react";
import { useNavigation, useRoute, CommonActions } from "@react-navigation/native";
import { PrivateRoutes } from "src/v2/routes/RoutesList";
import { useLocalRechargeContext } from "../../context";
import { useInternationalRechargeContext } from "../../../internationalRecharge/context";
import { CATALOGS_KEYS, INTERNATIONAL_SUFFIX, PROVIDERS } from "../../../../util/constants";

interface RouteParams {
    provider: any;
    product?: any;
    executeData?: any;
}

const useController = () => {
    const navigation = useNavigation();
    const route = useRoute();
    const localContext = useLocalRechargeContext();
    const intlContext = useInternationalRechargeContext();
    const { provider: routeProvider, product: routeProduct } = (route.params as RouteParams) || {};

    const provider = localContext.provider || routeProvider || null;
    const product = localContext.product || routeProduct || null;

    const isInternationalFlow = useMemo(() => {
        return Boolean(intlContext.product || intlContext.country);
    }, [intlContext.product, intlContext.country]);

    const isQuickNetFlow = useMemo(() => {
        return product?.type === CATALOGS_KEYS.DATA;
    }, [product]);

    const isSawaPackagesFlow = useMemo(() => {
        return product?.type === CATALOGS_KEYS.VOICE_AND_DATA;
    }, [product]);

    const providerId = useMemo(() => {
        return provider?.id ? String(provider.id) : '';
    }, [provider]);

    const isStcProvider = providerId === PROVIDERS.STC;

    const determineLocalTargetRoute = useCallback(() => {
        if (isQuickNetFlow) {
            return PrivateRoutes.TELECOM.LOCAL.QUICK_NET_PACKAGES;
        }
        if (isSawaPackagesFlow) {
            return PrivateRoutes.TELECOM.LOCAL.SAWA_PACKAGES;
        }
        return PrivateRoutes.TELECOM.LOCAL.PACKAGES;
    }, [isQuickNetFlow, isSawaPackagesFlow]);

    const buildLocalResetRoutes = useCallback((targetRoute: string) => {
        const routes = [
            { name: PrivateRoutes.TELECOM.ORIGIN },
            { name: PrivateRoutes.TELECOM.LOCAL.PROVIDERS },
        ];

        if (isStcProvider) {
            routes.push({ name: PrivateRoutes.TELECOM.LOCAL.SERVICES });
        }

        routes.push({ name: targetRoute });

        return routes;
    }, [isStcProvider]);

    const resetInternationalFlowStack = useCallback(() => {
        navigation.dispatch(
            CommonActions.reset({
                index: 1,
                routes: [
                    { name: PrivateRoutes.TELECOM.ORIGIN },
                    { name: PrivateRoutes.TELECOM.INTL_V2.PHONE_NUMBER, params: { screenNameSuffix: INTERNATIONAL_SUFFIX } },
                ],
            })
        );
        intlContext.setIsReorder(false);
    }, [intlContext, navigation]);

    const resetLocalFlowStack = useCallback((targetRoute: string) => {
        const routes = buildLocalResetRoutes(targetRoute);
        navigation.dispatch(
            CommonActions.reset({
                index: routes.length - 1,
                routes,
            })
        );
        localContext.setIsEditMode(false);
    }, [buildLocalResetRoutes, navigation, localContext]);

    // Primary button - pops the stack (navigate to dashboard)
    const handlePayNow = useCallback(() => {
        localContext.setIsEditMode(false);
        intlContext.setIsReorder(false);
        // Pop to top of stack or navigate to dashboard
        (navigation as any).popToTop();
    }, [navigation, localContext, intlContext]);

    // Secondary button - navigate back to recharge screen
    const handlePayLater = useCallback(() => {
        if (isInternationalFlow) {
            if (intlContext.isReorder) {
                resetInternationalFlowStack();
                return;
            }
            intlContext.setIsReorder(false);
            (navigation as any).navigate(PrivateRoutes.TELECOM.INTL_V2.PHONE_NUMBER, { screenNameSuffix: INTERNATIONAL_SUFFIX });
            return;
        }

        const targetRoute = determineLocalTargetRoute();

        if (localContext.isEditMode) {
            resetLocalFlowStack(targetRoute);
            return;
        }

        localContext.setIsEditMode(false);
        (navigation as any).navigate(targetRoute, provider ? { provider } : undefined);
    }, [
        determineLocalTargetRoute,
        intlContext,
        isInternationalFlow,
        localContext,
        navigation,
        provider,
        resetInternationalFlowStack,
        resetLocalFlowStack,
    ]);

    return {
        handlePayNow,
        handlePayLater,
    };
};

export default useController;

