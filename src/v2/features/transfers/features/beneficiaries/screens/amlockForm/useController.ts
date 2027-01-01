import {useCallback, useEffect, useMemo, useState} from 'react';
import {useNavigation, useRoute} from '@react-navigation/core';
import {useDispatch} from 'react-redux';
import {useTranslation} from 'react-i18next';
import moment from 'moment';
import {FormConfig, FormField} from 'src/v2/components/organisms/formBuilder/types';
import {SetToast} from 'urpay/redux/redux.actions';
import {getBeneficiariesAPI} from 'src/v2/features/transfers/api';
import {Util} from 'urpay/utils';
import i18n from 'src/i18next/i18n';

interface BeneficiaryDetails {
  beneficiaryId: string;
  amlReferenceId: string;
  firstName: string;
  lastName: string;
  countryCode: string;
}

const useController = () => {
  const navigation = useNavigation<any>();
  const route = useRoute();
  const dispatch = useDispatch();
  const {t} = useTranslation();

  const beneficiaryId = (route.params as any)?.beneficiaryId;

  const [loading, setLoading] = useState(true);
  const [beneficiaryDetails, setBeneficiaryDetails] =
    useState<BeneficiaryDetails | null>(null);
  const [countriesList, setCountriesList] = useState<
    {label: string; value: string}[]
  >([]);

  const getCountriesList = useCallback(() => {
    try {
      const countries = Util.RemoteConfig.getCountriesList() || [];
      const mapped = countries.map((country: any) => ({
        label:
          i18n.language === 'ar' ? country?.name_ar : country?.name_en,
        value: country.code,
      }));
      setCountriesList(Util.Functions.Fil(mapped));
    } catch (e: any) {
      dispatch(SetToast(t('general.somethingWentWrong'), 'danger'));
    }
  }, [dispatch, t]);

  const resolveOptionsSource = useCallback(
    (source: string) => {
      switch (source) {
        case 'countries':
          return countriesList;
        default:
          return [];
      }
    },
    [countriesList],
  );

  const resolveValidationValue = useCallback((rule: any) => {
    if (rule.type === 'max_date' && rule.value === 'today') {
      return {...rule, value: new Date()};
    }
    return rule;
  }, []);

  const hydrateFormConfig = useCallback(
    (rawConfig: any): FormConfig | null => {
      if (!rawConfig) return null;

      const allFields = rawConfig.sections.flatMap(
        (section: any) => section.fields,
      );
      const initialValues: Record<string, string> = {};
      allFields.forEach((field: any) => {
        if (field.name === 'firstName') {
          initialValues[field.name] = beneficiaryDetails?.firstName || '';
        } else if (field.name === 'lastName') {
          initialValues[field.name] = beneficiaryDetails?.lastName || '';
        } else {
          initialValues[field.name] = '';
        }
      });

      return {
        ...rawConfig,
        initialValues,
        sections: rawConfig.sections.map((section: any) => ({
          ...section,
          fields: section.fields.map((field: any) => {
            const hydratedField: FormField = {...field};
            if (field.optionsSource) {
              hydratedField.options = resolveOptionsSource(field.optionsSource);
            }
            if (field.validation) {
              hydratedField.validation = field.validation.map(resolveValidationValue);
            }
            return hydratedField;
          }),
        })),
      };
    },
    [beneficiaryDetails, resolveOptionsSource, resolveValidationValue],
  );

  const getBeneficiaryDetails = useCallback(async () => {
    setLoading(true);
    try {
      const api = getBeneficiariesAPI();
      const response = await api.getBeneficiaryDetails({beneficiaryId});
      setBeneficiaryDetails({
        beneficiaryId,
        amlReferenceId: response.body.AMLReferenceId,
        firstName: response.body.firstName,
        lastName: response.body.lastName,
        countryCode: response.body.countryCode,
      });
    } catch (e: any) {
      dispatch(SetToast(t('general.somethingWentWrong'), 'danger'));
    } finally {
      setLoading(false);
    }
  }, [beneficiaryId, dispatch, t]);

  useEffect(() => {
    getBeneficiaryDetails();
    getCountriesList();
  }, [getBeneficiaryDetails, getCountriesList]);

  const mergeFormConfigs = useCallback(
    (baseConfig: any, countryConfig: any) => {
      if (!countryConfig) return baseConfig;
      if (!baseConfig) return countryConfig;

      const mergedSections = baseConfig.sections.map((section: any) => {
        const countrySection = countryConfig.sections?.find(
          (s: any) => s.name === section.name,
        );
        if (!countrySection) return section;

        const mergedFields = [
          ...section.fields,
          ...countrySection.fields,
        ].sort((a: any, b: any) => (a.order || 0) - (b.order || 0));

        return {...section, fields: mergedFields};
      });

      return {...baseConfig, sections: mergedSections};
    },
    [],
  );

  const formConfig: FormConfig | null = useMemo(() => {
    const amlockConfig =
      Util.RemoteConfig.getInternationalTransferConfig()?.AMLock;
    if (!amlockConfig) return null;

    const baseConfig = amlockConfig.formConfig;
    const countryCode = beneficiaryDetails?.countryCode;
    const countryConfig = countryCode
      ? amlockConfig[`formConfig${countryCode}`]
      : null;

    const mergedConfig = mergeFormConfigs(baseConfig, countryConfig);
    return hydrateFormConfig(mergedConfig);
  }, [beneficiaryDetails?.countryCode, hydrateFormConfig, mergeFormConfigs]);

  const handleSubmit = useCallback(
    async (values: any) => {
      try {
        const api = getBeneficiariesAPI();
        const response = await api.AmendBeneficiary({
          beneficiaryId: beneficiaryDetails!.beneficiaryId,
          AMLReferenceId: beneficiaryDetails!.amlReferenceId,
          citizenship: values.nationality,
          dateOfBirth: moment(values.dateOfBirth).locale('en').format('YYYY-MM-DD'),
          firstName: values.firstName,
          lastName: values.lastName,
          middleName: values.middleName,
          ...Object.fromEntries(
            Object.entries(values).filter(
              ([key]) =>
                !['firstName', 'lastName', 'middleName', 'nationality', 'dateOfBirth'].includes(key),
            ),
          ),
        });
        if (response.withError) {
          dispatch(SetToast(t('general.somethingWentWrong'), 'danger'));
        } else {
          navigation.goBack();
        }
      } catch (e: any) {
        dispatch(SetToast(t('general.somethingWentWrong'), 'danger'));
      }
    },
    [beneficiaryDetails, dispatch, navigation, t],
  );

  return {
    formConfig,
    handleSubmit,
    loading,
  };
};

export default useController;
