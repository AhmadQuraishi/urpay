import {useContext, useMemo} from 'react';
import {useNavigation, useRoute} from '@react-navigation/core';
import {useDispatch} from 'react-redux';
import {SetToast} from 'src/redux/redux.actions';
import {MultiStepFlowContext} from 'src/components/MultiStepFlowV2';
import {useFAQs} from 'src/features/helpCenter&Support/hooks';
import languageUtil from 'urpay/utils/languageUtil';
import {
  HELP_CENTER_ROUTES,
  SERVICES_IDS,
} from 'src/features/helpCenter&Support/constants';

type FAQ = {
  id?: string;
  question: any;
  answer: any;
  category?: string;
  __score?: number;
};

export function useController() {
  const {navigate} = useNavigation<any>();
  const {params} = useRoute<any>();
  const dispatch = useDispatch();
  const {FAQs} = useFAQs();
  const {category, nextScreen, code, isShowTransaction = false} = params;
  console.log('🚀 ~ useController ~ params:', params);

  const CATEGORY_TO_FAQ_ID: Record<string, string> = {
    [SERVICES_IDS.LOCAL_TRANSFER]: '5feb11a11a99270017921eba',
    [SERVICES_IDS.WALLET_MANAGEMENT]: '5feaf4f01a99270017921e96',
    [SERVICES_IDS.CARDS]: '5feaf4f01a99270017921e96',
    [SERVICES_IDS.INTERNATIONAL_TRANSFER]: '5feb11a11a99270017921eba',
  };

  const selectedCategoryKey: string | undefined = params?.category;
  const faqCategoryId: string | undefined = selectedCategoryKey
    ? CATEGORY_TO_FAQ_ID[selectedCategoryKey]
    : undefined;

  const baseFAQs: FAQ[] = useMemo(() => {
    if (!Array.isArray(FAQs) || !FAQs.length) return [];
    if (!faqCategoryId) return FAQs as FAQ[];
    return (FAQs as FAQ[]).filter((faq) => faq?.category === faqCategoryId);
  }, [FAQs, faqCategoryId]);

  const getIssueKeywords = (issueTitle?: string) => {
    if (!issueTitle) return [] as string[];
    const text = languageUtil
      .translate(issueTitle)
      ?.toString?.()
      ?.toLowerCase?.() as string;
    if (!text) return [] as string[];
    return text
      .split(/\s+/)
      .map((word: string) => word.replace(/[^\p{L}\p{N}]/gu, ''))
      .filter((word: string) => word.length > 2);
  };

  const rankedFAQs: FAQ[] = useMemo(() => {
    if (!Array.isArray(baseFAQs) || !baseFAQs.length) return [];
    const issueKeywords = getIssueKeywords(category);
    if (!issueKeywords.length) return baseFAQs.slice(0, 6);

    const scoreFAQ = (faq: FAQ) => {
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
      .map((faq) => ({...faq, __score: scoreFAQ(faq)}))
      .sort((a, b) => (b.__score || 0) - (a.__score || 0));
  }, [baseFAQs, category]);

  const topFourFAQs = rankedFAQs.slice(0, 4);
  const shuffledTopFour = [...topFourFAQs].sort(() => Math.random() - 0.5);
  const mostRelated = shuffledTopFour[0] || null;
  const relatedThree = shuffledTopFour.slice(1, 4);

  const onViewAllFAQs = () => {
    navigate(HELP_CENTER_ROUTES.FAQs as any);
  };

  const onHelpful = (successMessage: string) => {
    dispatch(SetToast(successMessage, 'success'));
    navigate(HELP_CENTER_ROUTES.HELP_CENTER_DASHBOARD as any);
  };

  return {
    mostRelated,
    relatedThree,
    onViewAllFAQs,
    onHelpful,
    nextScreen,
    code,
    isShowTransaction,
  };
}
