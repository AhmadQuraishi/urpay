import { useState } from 'react';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { getUserTierDetails, getGlobalState } from 'urpay/redux/redux.selectors';
import { sortAndFilter, getNextRoute } from '../../util/functions';
import { SetToast } from 'urpay/redux/redux.actions';
import languageUtil from 'urpay/utils/languageUtil';
import { RadioOption } from 'src/v2/components/organisms/radioGroup';

interface Case {
    id: string;
    title: any;
    icon?: string;
    code?: string;
    documentRef?: any;
    action?: any;
}

type CaseSelectionRouteParams = {
    CaseSelection: {
        cases: Case[];
    };
};

const useController = () => {
    const { t } = useTranslation();
    const dispatch = useDispatch();
    const navigation = useNavigation<any>();
    const route = useRoute<RouteProp<CaseSelectionRouteParams, 'CaseSelection'>>();

    const { cases } = route.params;

    const [loading, setLoading] = useState(false);
    const [selectedValue, setSelectedValue] = useState<string>('');

    const userTier = useSelector(getUserTierDetails);
    const state = useSelector(getGlobalState);

    // Sort and filter cases based on user tier and state
    const sortedCases = sortAndFilter(cases, userTier.code, state) as Case[];

    const handleCaseConfirm = async () => {
        try {
            setLoading(true);

            const selectedOption = cases.find((item) => item.id === selectedValue);

            if (!selectedOption) {
                return;
            }


            const nextRoute = await getNextRoute(selectedOption);

            if (nextRoute && nextRoute.screen) {
                navigation.navigate(nextRoute.screen, nextRoute.params);
            }
        } catch (error) {
            (dispatch as any)(SetToast(t('general.messages.generalError'), 'danger'));
            console.error('Error handling case confirmation:', error);
        } finally {
            setLoading(false);
        }
    };

    const radioOptions: RadioOption[] = sortedCases.map((caseItem) => ({
        value: caseItem.id,
        label: languageUtil.translate(caseItem.title),
        avatar: caseItem.icon
            ? {
                iconName: caseItem.icon,
            }
            : undefined,
    }));

    const handleValueChange = (value: string) => {
        setSelectedValue(value);
    };

    const handleBack = () => {
        navigation.goBack();
    };

    return {
        loading,
        radioOptions,
        selectedValue,
        handleValueChange,
        handleCaseConfirm,
        handleBack,
        isNextDisabled: !selectedValue,
    };
};

export default useController;
