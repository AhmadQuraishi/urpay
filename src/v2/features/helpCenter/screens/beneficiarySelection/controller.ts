import { useState, useCallback, useMemo } from 'react';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { useDispatch } from 'react-redux';
import { SetToast } from 'urpay/redux/redux.actions';
import API from 'src/api';
import { HELP_CENTER_ROUTES } from '../../routes/constants';
import { ListViewRequest, ListViewResponse } from 'src/v2/components/organisms/screenListView';
import { ICellViewProps } from 'src/v2/components/molecules/cellView';
import { stat } from 'fs';

export interface BeneficiaryCellItem extends Pick<ICellViewProps, 'id' | 'avatar' | 'title' | 'subtitle'> {
    raw: any;
}

type BeneficiaryType = 'LOCAL' | 'INTERNATIONAL' | 'GLOBAL_WALLET';

interface BeneficiaryConfig {
    beneficiaryType?: BeneficiaryType;
    showSearch?: boolean;
}

type BeneficiarySelectionParams = {
    beneficiaryType?: BeneficiaryType;
    showSearch?: boolean;
    status?: string;
    classificationCode?: string;
    formConfig?: any;
};

const useController = () => {
    const dispatch = useDispatch();
    const navigation = useNavigation<any>();
    const route = useRoute<RouteProp<Record<string, BeneficiarySelectionParams>, string>>();

    const {  classificationCode, formConfig,beneficiaryType, showSearch,status } = route.params || {};



    const [selectedBeneficiary, setSelectedBeneficiary] = useState<BeneficiaryCellItem | null>(null);

    const getBeneficiaryApiParams = useCallback((search?: string, offset: number = 0) => {
        const baseParams = {
            limit: 20,
            offset,
            status: status ? status as any : undefined,
            ...(search ? { accountHolderName: search } : {}),
        };

        switch (beneficiaryType) {
            case 'INTERNATIONAL':
                return { ...baseParams, type: 'INTERNATIONAL' as const };
            case 'GLOBAL_WALLET':
                return {
                    ...baseParams,
                    type: 'INTERNATIONAL' as const,
                    isGlobalWallet: true,
                    deliveryOptionList: ['DIRECT_TO_ACCT'],
                };
            case 'LOCAL':
            default:
                return { ...baseParams, type: 'LOCAL' as const };
        }
    }, [beneficiaryType,status]);

    const fetchBeneficiaries = useCallback(async (request: ListViewRequest): Promise<ListViewResponse<BeneficiaryCellItem>> => {
        try {
            const apiParams = getBeneficiaryApiParams(request?.search, request?.pagination?.offset ?? 0);
            const response = await API.API_Calls.Beneficiaries.getBeneficiaries(apiParams);

            if (response.withError) {
                (dispatch as any)(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                return { data: [], pagination: undefined };
            }

            const list = response.body?.beneficiariesList || [];
            const items: BeneficiaryCellItem[] = list
                .map((b: any) => {
                    const name = b.accountHolderName || b.nickName || '';
                    return {
                        id: b.beneficiaryId,
                        avatar: { text: name },
                        title: name,
                        subtitle: b.iban || b.accountNumber || '',
                        status: b.status,
                        raw: b,
                    };
                });

            const currentOffset = request?.pagination?.offset ?? 0;
            const total = response.body?.count ?? 0;
            const newOffset = currentOffset + items.length;

            return {
                data: items,
                pagination: newOffset < total ? { offset: newOffset, total } : undefined,
            };
        } catch (err: any) {
            (dispatch as any)(SetToast(API.getErrorMessage(err?.errorCode), 'danger'));
            return { data: [], pagination: undefined };
        }
    }, [getBeneficiaryApiParams, dispatch]);

    const handleSelect = useCallback((item: BeneficiaryCellItem) => {
        setSelectedBeneficiary((prev) => prev?.id === item.id ? null : item);
    }, []);

    const isNextDisabled = useMemo(() => {
        return !selectedBeneficiary;
    }, [selectedBeneficiary]);

    const handleNext = useCallback(() => {
        if (!selectedBeneficiary) return;

        navigation.navigate(HELP_CENTER_ROUTES.createTicket, {
            classificationCode,
            formConfig,
            selectedBeneficiary: selectedBeneficiary.raw,
        });
    }, [navigation, classificationCode, formConfig, selectedBeneficiary]);

    return {
        showSearch,
        selectedBeneficiary,
        isNextDisabled,
        fetchBeneficiaries,
        handleSelect,
        handleNext,
    };
};

export default useController;
