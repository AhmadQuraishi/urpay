import { useCallback, useMemo } from "react";
import { useSelector } from "react-redux";
import { getUserWallets } from "urpay/redux/redux.selectors";
import API from "urpay/api";
import { useDispatch } from "react-redux";
import { SetToast } from "urpay/redux/redux.actions";
import { useTheme } from "src/Theme/useTheme";
import { ICellViewProps } from "src/v2/components/molecules/cellView";
import type { SawaProviderType } from "src/features/telecom/api/sawaRecharge.types";
import languageUtil from "urpay/utils/languageUtil";
import { useNavigation } from "@react-navigation/native";
import { PrivateRoutes } from "src/v2/routes/RoutesList";
import { ListViewRequest, ListViewResponse } from "src/v2/components/organisms/screenListView";
import { useLocalRechargeContext } from "../../context";
import { PROVIDERS, PROVIDERS_META, PROVIDERS_SUFFIX } from "../../../../util/constants";

const useController = () => {
    const { AppStylesV2 } = useTheme();
    const dispatch = useDispatch();
    const navigation = useNavigation();
    const context = useLocalRechargeContext();

    const fetchProviders = useCallback(async (request?: ListViewRequest): Promise<ListViewResponse<ICellViewProps>> => {
        try {
            const response = await API.API_Calls.SawaRechargeV2.getProviders({} as any);
            
            if (response.withError) {
                const errorCode = (response as any).errorCode;
                dispatch(SetToast(API.getErrorMessage(errorCode), 'danger'));
                return {
                    data: [],
                    pagination: null,
                };
            }

            const providers: SawaProviderType[] = (response as any).body?.providers || [];
            
            const mappedProviders: ICellViewProps[] = providers.map((provider) => {
                const { id, providerNameEn = '', providerNameAr = '' } = provider || {};
                const title = languageUtil.GetVariableTranslation({
                    ar: providerNameAr,
                    en: providerNameEn,
                });
                
                const providerMeta = PROVIDERS_META[String(id)] || {};
                const icon = providerMeta.icon || {};
                return {
                    id: String(id),
                    item: provider,
                    avatar: {
                        iconName:  icon.name  || 'phoneOutlined#revamp',
                        backgroundColor:  String(id) !== PROVIDERS.STC ?  icon.bgColor : AppStylesV2.background_light,
                        size: 'small',
                        fill: icon.bgColor,
                    },
                    title: title,
                    onPress: (id: string, item: any) => {
                        const providerItem = item as SawaProviderType;
                        // Set provider in context
                        context.setProvider(providerItem);
                        
                        const screenNameSuffix = PROVIDERS_SUFFIX[String(providerItem.id)];
                        if ([PROVIDERS.ZAIN, PROVIDERS.MOBILY].includes(String(providerItem.id))) {
                            (navigation as any).navigate(PrivateRoutes.TELECOM.LOCAL.PACKAGES, { screenNameSuffix });
                        } else {
                            (navigation as any).navigate(PrivateRoutes.TELECOM.LOCAL.SERVICES, { screenNameSuffix });
                        }
                    },
                };
            });

            return {
                data: mappedProviders,
                pagination:undefined,
            };
        } catch (e: any) {
            dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
            return {
                data: [],
                pagination: null,
            };
        }
    }, [dispatch, navigation, AppStylesV2, context]);

    return {
        fetchProviders,
    };
};

export default useController;

