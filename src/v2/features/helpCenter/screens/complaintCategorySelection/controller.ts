import { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { getUserTierDetails, getGlobalState } from 'urpay/redux/redux.selectors';
import { getCategories } from 'src/database/firestore/managers/helpAndSupport';
import { SetToast } from 'urpay/redux/redux.actions';
import languageUtil from 'urpay/utils/languageUtil';
import { RadioOption } from 'src/v2/components/organisms/radioGroup';
import { getNextRoute, sortAndFilter } from '../../util/functions';

interface Category {
    id: string;
    title: any;
    icon?: string;
    code?: string;
    documentRef?: any;
    action?: any;
}

const useController = () => {
    const { t } = useTranslation();
    const dispatch = useDispatch();
    const navigation = useNavigation<any>();

    const [loading, setLoading] = useState(false);
    const [categories, setCategories] = useState<Category[]>([]);
    const [selectedValue, setSelectedValue] = useState<string>('');

    const userTier = useSelector(getUserTierDetails);
    const state = useSelector(getGlobalState);

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
            setLoading(true);
            let data = await getCategories();
            if (data) {
                data = sortAndFilter(data, userTier.code, state);
                setCategories(data as Category[]);
            }
        } catch (error) {
            console.error('Error fetching categories:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleCategoryConfirm = async () => {
        try {
            setLoading(true);
            const selectedOption = categories.find((item) => item.id === selectedValue);

            if (!selectedOption) {
                return;
            }

            const nextRoute = await getNextRoute(selectedOption);

            if (nextRoute && nextRoute.screen) {
                navigation.navigate(nextRoute.screen, nextRoute.params);
            }
        } catch (error: any) {
            dispatch(SetToast(t('general.messages.generalError'), 'danger'));
            console.error('Error handling category confirmation:', error);
        } finally {
            setLoading(false);
        }
    };

    const radioOptions: RadioOption[] = categories.map((category) => ({
        value: category.id,
        label: languageUtil.translate(category.title),
        avatar: category.icon
            ? {
                iconName: category.icon,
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
        handleCategoryConfirm,
        handleBack,
        isNextDisabled: !selectedValue,
    };
};

export default useController;
