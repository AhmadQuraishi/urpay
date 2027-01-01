import type { ComponentType } from 'react';
import { useCallback, useMemo } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import * as Yup from 'yup';
import moment from 'moment';
import CountriesISO3 from 'country-iso-2-to-3';
import { Util } from 'urpay/utils';
import { dateServerFormat } from 'urpay/utils/dateUtil';
import languageUtil from 'urpay/utils/languageUtil';
import InputField from '../../../../../components/atoms/inputField';
import DatePickerField from '../../../../../components/organisms/form/datePickerField';
import DropDownListField from '../../../../../components/organisms/form/dropDownListField';
import { DatePickerMode } from '../../../../../components/molecules/customDatePicker/flexiblePicker/utils/enum';
import { PrivateRoutes } from '../../../../../routes/RoutesList';
import { useCreationContext } from '../context/creationContext';
import { sortOptionsByLabel } from '../../../utils/helper';


const DATE_FIELD_PROPS = {
  mode: DatePickerMode.DAY_MONTH_YEAR,
  isHijri: false,
  withRange: false,
  format: 'YYYY-MM-DD',
};

type PersonalInformationField = {
  name: string;
  label: { key: string };
  component: ComponentType<any>;
  [key: string]: any;
};

// Sourced from the real "Personal Details" screenshot.
export const PERSONAL_INFORMATION_FIELDS: PersonalInformationField[] = [
  { name: 'firstNameEn', label: { key: 'neopWallet&Vas.DarahimInfo.Label1' }, component: InputField },
  { name: 'secondNameEn', label: { key: 'neopWallet&Vas.DarahimInfo.Label2' }, component: InputField },
  { name: 'thirdNameEn', label: { key: 'neopWallet&Vas.DarahimInfo.Label3' }, component: InputField },
  { name: 'lastNameEn', label: { key: 'neopWallet&Vas.DarahimInfo.Label4' }, component: InputField },
  { name: 'firstNameAr', label: { key: 'neopWallet&Vas.DarahimInfo.Label5' }, component: InputField },
  { name: 'secondNameAr', label: { key: 'neopWallet&Vas.DarahimInfo.Label6' }, component: InputField },
  { name: 'thirdNameAr', label: { key: 'neopWallet&Vas.DarahimInfo.Label7' }, component: InputField },
  { name: 'lastNameAr', label: { key: 'neopWallet&Vas.DarahimInfo.Label8' }, component: InputField },
  { name: 'placeOfBirth', label: { key: 'neopWallet&Vas.DarahimInfo.Label9' }, component: InputField },
  { name: 'dateOfBirth', label: { key: 'neopWallet&Vas.DarahimInfo.Label10' }, component: DatePickerField, ...DATE_FIELD_PROPS },
  { name: 'nationality', label: { key: 'neopWallet&Vas.DarahimInfo.Label11' }, component: InputField },
  { name: 'idExpiryDate', label: { key: 'neopWallet&Vas.DarahimInfo.Label12' }, component: DatePickerField, ...DATE_FIELD_PROPS },
];

const COUNTRY_FIELD_NAMES = ['placeOfBirth', 'nationality'];

// getCountriesList()'s code is ISO3; consumerDetails may return ISO2 (e.g. "SA").
const normalizeCountryCode = (code?: string): string => {
  if (!code) return '';
  return code.length === 2 ? CountriesISO3(code) : code;
};

const parseInitialDate = (value?: string): Date | undefined => {
  if (!value) return undefined;
  const parsed = moment(value);
  return parsed.isValid() ? parsed.toDate() : undefined;
};

const formatDateOfBirth = (value?: string | Date): string =>
  value ? dateServerFormat(value, false) : '';

const compileNameRegex = (pattern?: string): RegExp => {
  try {
    return new RegExp(pattern || '.*');
  } catch {
    return /.*/;
  }
};

const usePersonalInformationController = () => {
  const navigation = useNavigation<any>();
  const { t } = useTranslation();
  const { setPersonalInformation, userStatus, userStatusLoading: fieldsLoading } = useCreationContext();
  const consumerDetails = userStatus?.consumerDetails;

  const countryOptions = useMemo(
    () =>
      sortOptionsByLabel(
        (Util.RemoteConfig.getCountriesList() ?? []).map((country) => ({
          label: languageUtil.translate({ en: country.name_en, ar: country.name_ar }),
          value: country.code,
        }))
      ),
    []
  );

  const retrievedValues = useMemo(
    () => {
      return {
      firstNameEn: consumerDetails?.nameEn?.firstName ?? '',
      secondNameEn: consumerDetails?.nameEn?.fatherName ?? '',
      thirdNameEn: consumerDetails?.nameEn?.grandFatherName ?? '',
      lastNameEn: consumerDetails?.nameEn?.familyName ?? '',
      firstNameAr: consumerDetails?.nameAr?.firstName ?? '',
      secondNameAr: consumerDetails?.nameAr?.fatherName ?? '',
      thirdNameAr: consumerDetails?.nameAr?.grandFatherName ?? '',
      lastNameAr: consumerDetails?.nameAr?.familyName ?? '',
      placeOfBirth: normalizeCountryCode(consumerDetails?.countryOfBirth),
      dateOfBirth: formatDateOfBirth(consumerDetails?.dateOfBirth),
      unverifiedDateOfBirth: formatDateOfBirth(consumerDetails?.unverifiedDateOfBirth),
      nationality: normalizeCountryCode(consumerDetails?.nationality),
      idExpiryDate: consumerDetails?.poiDetails?.poiExpiryDate ?? '',
    };
    },
    [consumerDetails]
  );

  const initialValues = useMemo(
    () => ({
      ...retrievedValues,
      dateOfBirth: parseInitialDate(retrievedValues.dateOfBirth) ?? retrievedValues.dateOfBirth,
      idExpiryDate: parseInitialDate(retrievedValues.idExpiryDate) ?? retrievedValues.idExpiryDate,
    }),
    [retrievedValues]
  );

  const fields = useMemo(
    () =>
      PERSONAL_INFORMATION_FIELDS.map((field) => {
        const retrievedValue = retrievedValues[field.name as keyof typeof retrievedValues];
        const countryProps = COUNTRY_FIELD_NAMES.includes(field.name)
          ? { component: DropDownListField, options: countryOptions, valueKey: 'value', searchable: true }
          : {};
        return { ...field, ...countryProps, disabled: Boolean(retrievedValue) };
      }),
    [countryOptions, retrievedValues]
  );

  const validationSchema = useMemo(() => {
    const nameValidation = Util.RemoteConfig.getRegexConfig()?.drahim?.name;
    const englishNameRegex = compileNameRegex(nameValidation?.en);
    const arabicNameRegex = compileNameRegex(nameValidation?.ar);
    

    const getNameSchema = (regex: RegExp, fieldName: keyof typeof retrievedValues) => {
      if (retrievedValues[fieldName]) {
        return Yup.string();
      }
      return Yup.string()
        .required(t('general.messages.1'))
        .matches(regex, {
          message: t('neopWallet&Vas.DarahimInfo.Error'),
          excludeEmptyString: true,
        });
    };

    return Yup.object({
      firstNameEn: getNameSchema(englishNameRegex, 'firstNameEn'),
      secondNameEn: getNameSchema(englishNameRegex, 'secondNameEn'),
      thirdNameEn: getNameSchema(englishNameRegex, 'thirdNameEn'),
      lastNameEn: getNameSchema(englishNameRegex, 'lastNameEn'),
      firstNameAr: getNameSchema(arabicNameRegex, 'firstNameAr'),
      secondNameAr: getNameSchema(arabicNameRegex, 'secondNameAr'),
      thirdNameAr: getNameSchema(arabicNameRegex, 'thirdNameAr'),
      lastNameAr: getNameSchema(arabicNameRegex, 'lastNameAr'),
      placeOfBirth: Yup.string().required(t('general.messages.1')),
      dateOfBirth: Yup.string().required(t('general.messages.1')),
      nationality: Yup.string().required(t('general.messages.1')),
      idExpiryDate: Yup.string().required(t('general.messages.1')),
    });
  }, [t, retrievedValues]);


  const onSubmit = useCallback(
    async (values: Record<string, string | Date>) => {
      const personalInformationValues = Object.fromEntries(
        Object.entries(values).map(([key, value]) => [
          key,
          value instanceof Date ? dateServerFormat(value, false) : value,
        ])
      );
      setPersonalInformation(personalInformationValues);
      navigation.navigate(PrivateRoutes.DRAHIM.PERSONAL_INFO_QUESTIONS);
    },
    [navigation, setPersonalInformation]
  );

  return {
    fields,
    fieldsLoading,
    initialValues,
    validationSchema,
    onSubmit,
  };
};

export default usePersonalInformationController;
