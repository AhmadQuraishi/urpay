import { useCallback, useMemo, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useDispatch } from 'react-redux';
import { SetToast } from 'urpay/redux/redux.actions';
import languageUtil from 'urpay/utils/languageUtil';
import { Util } from 'urpay/utils';
import API from 'src/api';
import { PrivateRoutes } from '../../../../../routes/RoutesList';
import { useCreationContext } from '../context/creationContext';
import { PERSONAL_INFORMATION_FIELDS } from '../personalInformation/controller';
import { KYC_SECTIONS } from '../constants';
import { getVisibleKycItems, KYC_ANSWER_TYPES } from '../util';

// Where each confirmation card's edit icon should navigate back to.
const KYC_SECTION_EDIT_ROUTES: Record<string, string> = {
  [KYC_SECTIONS.PERSONAL_INFO]: PrivateRoutes.DRAHIM.PERSONAL_INFO_QUESTIONS,
  [KYC_SECTIONS.EMPLOYMENT_INFO]: PrivateRoutes.DRAHIM.EMPLOYMENT_INFO,
  [KYC_SECTIONS.INCOME_AND_WEALTH_INFO]: PrivateRoutes.DRAHIM.INCOME_AND_WEALTH_INFO,
  [KYC_SECTIONS.INVESTMENT_INFO]: PrivateRoutes.DRAHIM.INVESTMENT_INFO,
};

const COUNTRY_FIELD_NAMES = ['placeOfBirth', 'nationality'];

const useConfirmationController = () => {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const { personalInformation, kycAnswers, userStatus, acceptedTermIds, setAcceptedTermIds } =
    useCreationContext();
  const [isLoading, setIsLoading] = useState(false);

  const countryNameByCode = useMemo(
    () =>
      Object.fromEntries(
        (Util.RemoteConfig.getCountriesList() ?? []).map((country) => [
          country.code,
          languageUtil.translate({ en: country.name_en, ar: country.name_ar }),
        ])
      ),
    []
  );

  const personalInformationData = useMemo(
    () =>
      PERSONAL_INFORMATION_FIELDS.map((field) => {
        const rawValue = personalInformation[field.name] || '';
        const subtitle = COUNTRY_FIELD_NAMES.includes(field.name)
          ? countryNameByCode[rawValue] || rawValue
          : rawValue;

        return {
          id: field.name,
          title: field.label,
          subtitle,
        };
      }),
    [personalInformation, countryNameByCode]
  );

  const onEditPersonalInformation = useCallback(() => {
    navigation.navigate(PrivateRoutes.DRAHIM.PERSONAL_INFORMATION);
  }, [navigation]);

  // One review card per KYC section (PERSONAL_INFO, EMPLOYMENT_INFO,
  // INCOME_AND_WEALTH_INFO, INVESTMENT_INFO) — built from the real questions
  // + the answers collected on each of the 4 dynamic screens.
  const kycSectionCards = useMemo(() => {
    const questions = userStatus?.kycDetails?.kycQuestions ?? [];
    const sectionTitles = userStatus?.kycDetails?.sectionTitles ?? [];

    return Object.values(KYC_SECTIONS).map((sectionId) => {
      const sectionTitle = sectionTitles.find((section) => section.id === sectionId);
      const sectionAnswers = kycAnswers[sectionId] ?? {};
      const sectionQuestions = questions.filter((question) => question.section === sectionId);
      const visibleQuestions = getVisibleKycItems(sectionQuestions, questions, sectionAnswers).flatMap(
        (item) => (item.type === 'group' ? item.questions : [item.question])
      );

      const data = visibleQuestions
        .map((question) => {
          const rawValue = sectionAnswers[question.id];
          let subtitle = '';

          const isOptionBasedAnswer =
            question.answerType === KYC_ANSWER_TYPES.SINGLE_SELECTION ||
            question.answerType === KYC_ANSWER_TYPES.MULTI_SELECTION ||
            question.answerType === KYC_ANSWER_TYPES.DROPDOWN;

          if (isOptionBasedAnswer && question.options?.length) {
            const selectedIds = Array.isArray(rawValue) ? rawValue : [rawValue];
            subtitle = question.options
              .filter((option) => selectedIds.includes(option.id))
              .map((option) =>
                languageUtil.translate({ en: option.valueEn, ar: option.valueAr })
              )
              .join(', ');
          } else {
            subtitle = rawValue ?? '';
          }

          return {
            id: question.id,
            title: languageUtil.translate({ en: question.titleEn, ar: question.titleAr }),
            subtitle,
          };
        });

      return {
        sectionId,
        headerLabel: sectionTitle
          ? languageUtil.translate({ en: sectionTitle.titleEn, ar: sectionTitle.titleAr })
          : sectionId,
        data,
        onEdit: () => navigation.navigate(KYC_SECTION_EDIT_ROUTES[sectionId]),
      };
    });
  }, [userStatus, kycAnswers, navigation]);

  const termsData = useMemo(
    () =>
      (userStatus?.terms ?? [])
        .map((term) => ({
          id: term.termId,
          title: languageUtil.translate({ en: term.termTitleEn, ar: term.termTitleAr }),
          url: languageUtil.translate({ en: term.termUrlEn, ar: term.termUrlAr }) || undefined,
        }))
        .filter((term) => !term.url),
    [userStatus]
  );

  const [checkedTermIds, setCheckedTermIds] = useState<Set<string>>(new Set());

  const onToggleTerm = useCallback((id: string) => {
    setCheckedTermIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const allTermsAccepted =
    termsData.length === 0 || termsData.every((term) => checkedTermIds.has(term.id));

  const onConfirm = useCallback(async () => {
    setIsLoading(true);

    setAcceptedTermIds([...acceptedTermIds, ...Array.from(checkedTermIds)]);

    try {
      const response = await API.API_Calls.Drahim.initiateRegistration({ action: 'Initiate' });

      if (response?.withError || response?.body?.status !== 'INITIATED') {
        setIsLoading(false);
        dispatch(SetToast(API.getErrorMessage(response?.errorCode), 'danger'));
        return;
      }

      setIsLoading(false);
      navigation.navigate(PrivateRoutes.DRAHIM.VERIFICATION);
    } catch (error: any) {
      setIsLoading(false);
      dispatch(SetToast(API.getErrorMessage(error?.errorCode, error), 'danger'));
    }
  }, [navigation, dispatch, checkedTermIds, acceptedTermIds, setAcceptedTermIds]);

  return {
    personalInformationData,
    kycSectionCards,
    termsData,
    checkedTermIds,
    onToggleTerm,
    onConfirm,
    onEditPersonalInformation,
    isLoading,
    submitDisabled: isLoading || !allTermsAccepted,
  };
};

export default useConfirmationController;
