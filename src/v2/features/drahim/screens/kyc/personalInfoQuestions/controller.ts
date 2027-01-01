import { useMemo, useCallback } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import AppContext from 'urpay/utils/AppContext';
import { PrivateRoutes } from '../../../../../routes/RoutesList';
import { useCreationContext } from '../context/creationContext';
import { getKycValidationSchema } from '../util';
import { KYC_SECTIONS } from '../constants';

const usePersonalInfoQuestionsController = () => {
  const navigation = useNavigation<any>();
  const { t } = useTranslation();
  
  const { userStatus, userStatusLoading, kycAnswers, setKycSectionAnswers, kycQuestionsBySection } =
  useCreationContext();
  
  const sectionQuestions = kycQuestionsBySection[KYC_SECTIONS.PERSONAL_INFO] ?? [];
  const allQuestions = userStatus?.kycDetails?.kycQuestions ?? [];
  
  const personalInfoDefaults = useMemo((): Record<string, string> => {
    const userDetails = AppContext.getUserDetails() ?? {};
    const userAddress = AppContext.getUserAddress() ?? {};
    const defaults: Record<string, string> = {};
    
    if (userDetails.email) defaults.EMAIL = userDetails.email;
    if (userDetails.virtualIBAN) defaults.IBAN = userDetails.virtualIBAN;
    if (userAddress.city) defaults.MANUAL_ADDRESS_CITY = userAddress.city;
    if (userAddress.district) defaults.MANUAL_ADDRESS_DISTRICT = userAddress.district;
    defaults.MANUAL_ADDRESS_STREET_EN = userAddress.isAddressFilledInEnglish ? userAddress.streetName ?? '' : '';
    defaults.MANUAL_ADDRESS_STREET_AR = !userAddress.isAddressFilledInEnglish ? userAddress.streetName ?? '' : '';
    if (userAddress.buildingNumber) defaults.MANUAL_ADDRESS_BUILDING_NUMBER = userAddress.buildingNumber;
    if (userAddress.unitNumber) defaults.MANUAL_ADDRESS_UNIT_NUMBER = userAddress.unitNumber;
    if (userAddress.additionalNumber) defaults.MANUAL_ADDRESS_ADDITIONAL_NUMBER = userAddress.additionalNumber;
    if (userAddress.postalCode) defaults.MANUAL_ADDRESS_POSTAL_CODE = userAddress.postalCode;

    return defaults;
  }, []);

  const initialValues = useMemo(
    () => ({ ...personalInfoDefaults, ...(kycAnswers[KYC_SECTIONS.PERSONAL_INFO] ?? {}) }),
    [kycAnswers, personalInfoDefaults]
  );

  const validationSchema = useMemo(
    () => getKycValidationSchema(sectionQuestions, allQuestions, t),
    [sectionQuestions, allQuestions, t]
  );

  const onSubmit = useCallback(
    async (values: Record<string, any>) => {
      setKycSectionAnswers(KYC_SECTIONS.PERSONAL_INFO, values);
      navigation.navigate(PrivateRoutes.DRAHIM.EMPLOYMENT_INFO);
    },
    [navigation, setKycSectionAnswers]
  );

  return {
    fieldsLoading: userStatusLoading,
    sectionQuestions,
    allQuestions,
    initialValues,
    personalInfoDefaults,
    validationSchema,
    onSubmit,
  };
};

export default usePersonalInfoQuestionsController;
