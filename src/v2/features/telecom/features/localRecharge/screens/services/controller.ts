import { useCallback, useMemo } from "react";
import { useNavigation } from "@react-navigation/native";
import { useTheme } from "src/Theme/useTheme";
import { ICellViewProps } from "src/v2/components/molecules/cellView";
import { PrivateRoutes } from "src/v2/routes/RoutesList";
import { useLocalRechargeContext } from "../../context";
import { PROVIDERS_SUFFIX } from "../../../../util/constants";

const useController = () => {
    const { AppStylesV2 } = useTheme();
    const navigation = useNavigation();
    const context = useLocalRechargeContext();

    const { provider } = context;
    const screenNameSuffix = PROVIDERS_SUFFIX[String(provider?.id)];

    // Define the 3 STC services
    const services: ICellViewProps[] = useMemo(() => {
        return [
            {
                id: 'sawa-recharge',
                title: { key: 'neoC&P.STCRe.Label3' },
                avatar: {
                    iconName: 'mapOfSaudi#revamp',
                    backgroundColor: AppStylesV2.purple,
                    size: 'small',
                    fill: AppStylesV2.light,
                },
                onPress: (id: string) => {
                    // Navigate to packages screen for SawaRecharge
                    (navigation as any).navigate(PrivateRoutes.TELECOM.LOCAL.PACKAGES, { screenNameSuffix });
                },
            },
            {
                id: 'service-2',
                title: { key: 'neoC&P.STCRe.Label2' },
                avatar: {
                    iconName: 'wifi#revamp',
                    backgroundColor: AppStylesV2.seaform_green,
                    size: 'small',
                    fill: AppStylesV2.light,
                },
                onPress: (id: string) => {
                    // Navigate to Quick Net Packages
                    (navigation as any).navigate(PrivateRoutes.TELECOM.LOCAL.QUICK_NET_PACKAGES);
                },
            },
            {
                id: 'service-3',
                title: { key: 'neoC&P.STCRe.Label1' },
                avatar: {
                    iconName: 'electricity#revamp',
                    backgroundColor: AppStylesV2.sky_blue,
                    size: 'small',
                    fill: AppStylesV2.light,
                },
                onPress: (id: string) => {
                    // Navigate to Sawa Packages
                    (navigation as any).navigate(PrivateRoutes.TELECOM.LOCAL.SAWA_PACKAGES);
                },
            },
        ];
    }, [navigation, AppStylesV2, screenNameSuffix]);

    const headerTitle = useMemo(() => {
        return { key: 'neoC&P.STCRe.Title1' };
    }, []);

    const headerDescription = useMemo(() => {
        return { key: 'neoC&P.STCRe.Des1' };
    }, []);

    return {
        services,
        headerTitle,
        headerDescription,
        provider,
    };
};

export default useController;

