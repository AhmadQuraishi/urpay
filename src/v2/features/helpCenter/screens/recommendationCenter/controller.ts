import { useCallback, useMemo } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useDispatch } from 'react-redux';
import { SetToast } from 'src/redux/redux.actions';
import { useFAQs } from 'src/features/helpCenter&Support/hooks';
import languageUtil from 'urpay/utils/languageUtil';

import { HELP_CENTER_ROUTES, HELP_CENTER_ROUTES as V2_HELP_CENTER_ROUTES } from '../../routes/constants';
import { SERVICES_IDS } from '../../util/constants';
const MARKETPLACE_TRANSACTION_TYPE = 'MAGENTO_ONLINE_MARKETPLACE';
interface FAQ {
    id?: string;
    question: any;
    answer: any;
    category?: string;
    __score?: number;
}

interface RouteParams {
    category?: string;
    nextScreen?: string;
    classificationCode?: string;
    formConfig?: any;
    nextScreenParams: any;
}


const useController = () => {
    const navigation = useNavigation<any>();
    const { params } = useRoute<any>();
    const dispatch = useDispatch();
    const { FAQs } = useFAQs();

    const { category, nextScreen, classificationCode, formConfig, nextScreenParams } = params;

    const CATEGORY_TO_FAQ_ID: Record<string, string> = useMemo(() => ({
        [SERVICES_IDS.LOCAL_TRANSFER]: '5feb11a11a99270017921eba',
        [SERVICES_IDS.WALLET_MANAGEMENT]: '5feaf4f01a99270017921e96',
        [SERVICES_IDS.CARDS]: '5feaf4f01a99270017921e96',
        [SERVICES_IDS.INTERNATIONAL_TRANSFER]: '5feb11a11a99270017921eba',
    }), []);

    const faqCategoryId = useMemo(() => {
        return category ? CATEGORY_TO_FAQ_ID[category] : undefined;
    }, [category, CATEGORY_TO_FAQ_ID]);

    const baseFAQs = useMemo((): FAQ[] => {
        if (!Array.isArray(FAQs) || !FAQs.length) return [];
        if (!faqCategoryId) return FAQs as FAQ[];
        return (FAQs as FAQ[]).filter((faq) => faq?.category === faqCategoryId);
    }, [FAQs, faqCategoryId]);

    const getIssueKeywords = useCallback((issueTitle?: string): string[] => {
        if (!issueTitle) return [];
        const text = languageUtil
            .translate(issueTitle)
            ?.toString?.()
            ?.toLowerCase?.() as string;
        if (!text) return [];
        return text
            .split(/\s+/)
            .map((word: string) => word.replace(/[^\p{L}\p{N}]/gu, ''))
            .filter((word: string) => word.length > 2);
    }, []);

    const rankedFAQs = useMemo((): FAQ[] => {
        if (!Array.isArray(baseFAQs) || !baseFAQs.length) return [];
        const issueKeywords = getIssueKeywords(category);
        if (!issueKeywords.length) return baseFAQs.slice(0, 6);

        const scoreFAQ = (faq: FAQ): number => {
            let score = 0;
            const question =
                languageUtil
                    .translate((faq?.question as any)?.text || (faq?.question as any))
                    ?.toString?.()
                    ?.toLowerCase?.() || '';
            const answer =
                languageUtil
                    .translate((faq?.answer as any)?.text || (faq?.answer as any))
                    ?.toString?.()
                    ?.toLowerCase?.() || '';
            const fullText = `${question} ${answer}`;
            issueKeywords.forEach((keyword) => {
                if (fullText.includes(keyword)) score += 1;
            });
            return score;
        };

        return [...baseFAQs]
            .map((faq) => ({ ...faq, __score: scoreFAQ(faq) }))
            .sort((a, b) => (b.__score || 0) - (a.__score || 0));
    }, [baseFAQs, category, getIssueKeywords]);

    const { mostRelated, relatedFAQs } = useMemo(() => {
        const topFourFAQs = rankedFAQs.slice(0, 4);
        const shuffledTopFour = [...topFourFAQs].sort(() => Math.random() - 0.5);
        return {
            mostRelated: shuffledTopFour[0] || null,
            relatedFAQs: shuffledTopFour.slice(1, 4),
        };
    }, [rankedFAQs]);

    const handleViewAllFAQs = useCallback(() => {
        navigation.navigate(HELP_CENTER_ROUTES.FAQs as any);
    }, [navigation]);

    const handleHelpful = useCallback((successMessage: string) => {
        dispatch(SetToast(successMessage, 'success'));
        navigation.navigate(V2_HELP_CENTER_ROUTES.HELP_CENTER_DASHBOARD as any);
    }, [dispatch, navigation]);

    const handleNotHelpful = useCallback(() => {
        if (nextScreen) {
            if (nextScreenParams) {
                try {
                    const nextScreenParamsJson = JSON.parse(nextScreenParams);
                    navigation.navigate(nextScreen, {
                        ...nextScreenParamsJson, classificationCode, formConfig, action: {
                            label: { "key": "General.Next" },
                            onSubmit: onSubmit
                        }
                    });
                } catch (e) {
                    return;
                }

            } else {
                navigation.navigate(nextScreen, { classificationCode, formConfig });
            }
        }
    }, [navigation, nextScreen, classificationCode, formConfig, nextScreenParams]);

    const onSubmit = useCallback((transaction) => {

        console.log('Transaction in onSubmit:', transaction);
        const isStoreTransaction = transaction.selectedTransaction.transactionRequestType === MARKETPLACE_TRANSACTION_TYPE;

        if (isStoreTransaction) {
            // Navigate to product selection for store transactions
            setImmediate(() => {
                navigation.navigate(HELP_CENTER_ROUTES.productSelection, {
                    classificationCode,
                    formConfig,
                    selectedTransaction: transaction.selectedTransaction,
                });
            });
            return;
        }
        navigation.navigate(HELP_CENTER_ROUTES.createTicket, { classificationCode, formConfig, selectedTransaction: transaction.selectedTransaction });
    }, [classificationCode, formConfig, navigation]);

    return {

        mostRelated,
        relatedFAQs,
        handleViewAllFAQs,
        handleHelpful,
        handleNotHelpful,
        nextScreen,
        code: classificationCode,
    };
};

export default useController;
