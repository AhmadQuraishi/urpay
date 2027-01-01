import { useMemo, useCallback } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { PrivateRoutes } from '../../../../../routes/RoutesList';
import { useCreationContext } from '../context/creationContext';
import { getKycValidationSchema } from '../util';
import { KYC_SECTIONS } from '../constants';

const useIncomeAndWealthInfoController = () => {
  const navigation = useNavigation<any>();
  const { t } = useTranslation();
  const { userStatus, userStatusLoading, kycAnswers, setKycSectionAnswers, kycQuestionsBySection } =
    useCreationContext();

  const sectionQuestions = kycQuestionsBySection[KYC_SECTIONS.INCOME_AND_WEALTH_INFO] ?? [];
  const allQuestions = userStatus?.kycDetails?.kycQuestions ?? [];

  const initialValues = useMemo(() => kycAnswers[KYC_SECTIONS.INCOME_AND_WEALTH_INFO] ?? {}, [kycAnswers]);

  const validationSchema = useMemo(
    () => getKycValidationSchema(sectionQuestions, allQuestions, t),
    [sectionQuestions, allQuestions, t]
  );

  const onSubmit = useCallback(
    async (values: Record<string, any>) => {
      setKycSectionAnswers(KYC_SECTIONS.INCOME_AND_WEALTH_INFO, values);
      navigation.navigate(PrivateRoutes.DRAHIM.INVESTMENT_INFO);
    },
    [navigation, setKycSectionAnswers]
  );

  return {
    fieldsLoading: userStatusLoading,
    sectionQuestions,
    allQuestions,
    initialValues,
    validationSchema,
    onSubmit,
  };
};

export default useIncomeAndWealthInfoController;
