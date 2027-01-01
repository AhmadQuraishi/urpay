import {useCallback, useMemo, useState, useRef, useEffect} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/native';
import CountriesISO3 from 'country-iso-2-to-3';
import API from 'urpay/api';
import {getUserDetails, getIntContactsList} from 'urpay/redux/redux.selectors';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {IFormBuilderRef} from 'src/v2/components/organisms/formBuilder';
import {
  FIELD_TYPES,
  VALIDATION_TYPES,
} from 'src/v2/components/organisms/formBuilder/constants';
import {useInternationalRechargeContext} from '../../context';
import {INTERNATIONAL_SUFFIX} from '../../../../util/constants';
import {SetToast} from 'urpay/redux/redux.actions/setToast';
import {IContactListSheetRef} from 'src/v2/components/templates/sheets/contactListSheet';
import languageUtil from 'urpay/utils/languageUtil';
import {Util} from 'src/util';
import TelecomUtils from 'src/v2/features/telecom/util/utils';
import {
  InternationalCountryType,
  InternationalProductType,
  InternationalProviderType,
} from '../../context/types';
import {FormConfig} from 'src/v2/components/organisms/formBuilder/types';
import {useTranslation} from 'react-i18next';
import i18n from 'src/i18next/i18n';
import { IDropDownOption } from 'src/v2/components/organisms/form/dropDownListField';

interface CountryAPIResponse {
  countryCode: string;
  countryName: string;
  mobileMinLength: number;
  mobileMaxLength: number;
  prefix: string;
}

const useController = (
  contactListSheetRef: React.RefObject<IContactListSheetRef | null>
) => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const formRef = useRef<IFormBuilderRef>(null);
  const context = useInternationalRechargeContext();
  const userDetails = useSelector(getUserDetails);
  const intlContacts = useSelector(getIntContactsList);
  const {t} = useTranslation();

  const {country, mobileNumber: contextMobileNumber} = context;

  const [selectedCountry, setSelectedCountry] = useState<IDropDownOption>();
  const [isFormValid, setIsFormValid] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [countriesList, setCountriesList] = useState<any[]>([]);
  const allCountriesRef = useRef<InternationalCountryType[]>([]);
  const [isValidPhoneNumber, setIsValidPhoneNumber] = useState(false);
  // Fetch country list on mount
  useEffect(() => {
    getCountriesList();
  }, []);

  const getCountriesList = async () => {
    try {
      setIsLoading(true);
      const response = await API.API_Calls.HoiV2.getHoiCountryList({});
      if (response.withError === true) {
        throw response;
      }

      const countriesList = Util.RemoteConfig.getCountriesList();
      const countries: InternationalCountryType[] =
        response.body.HOICountriesListInquiryRs.map(
          (countryItem: CountryAPIResponse) => {
            const code =
              countryItem.countryCode.length === 2
                ? CountriesISO3(countryItem.countryCode)
                : countryItem.countryCode;
            const country = countriesList.find((c) => c.code === code);
            return {
              ...country,
              label: languageUtil.GetVariableTranslation({en: country?.name_en, ar: country?.name_ar}) || countryItem.countryName,
              value:
                countryItem.countryCode.length === 3
                  ? countryItem.countryCode
                  : CountriesISO3(countryItem.countryCode),
              mobileMinLength: countryItem.mobileMinLength - 1,
              mobileMaxLength: countryItem.mobileMaxLength,
              prefix: countryItem.prefix,
              countryCode: countryItem.countryCode,
            };
          }
        );

      // Filter out invalid entries
      const filteredCountries = Util.Functions.Fil(countries);
      allCountriesRef.current = filteredCountries;
      setCountriesList(filteredCountries);
    } catch (e: any) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    } finally {
      setIsLoading(false);
    }
  };

  // Get default country based on user nationality
  const defaultCountry = useMemo(() => {
    if (countriesList.length === 0) return '';
    const userNationality = userDetails?.nationality;
    const matchingCountry = countriesList.find(
      (c) => c.value === userNationality
    );
    return matchingCountry?.prefix || countriesList[0]?.prefix || '';
  }, [countriesList, userDetails?.nationality]);

  // Country options for FormBuilder
  const countryOptions = useMemo(() => {
    return countriesList.map((c) => ({
      ...c,
      label: c.label,
      value: c.prefix,
      icon: c.countryCode, // For flag display
    }));
  }, [countriesList]);

  // Get selected country from form or default
  const getSelectedCountry = useCallback(
    (countryCode: string) => {
      // console.log("==emad==","getSelectedCountry", {selectedCountry, countriesList})
      const country = countriesList.find(
        (c) => c.code == selectedCountry?.value || c.prefix == selectedCountry?.value
      );
      return country;
    },
    [selectedCountry, countriesList]
  );

  // Clean phone number based on country
  const cleanPhoneNumber = useCallback(
    (input: string, countryValue: string): string => {
      const selectedCountry = getSelectedCountry(countryValue);
      if (!selectedCountry) {
        return input;
      }

      let cleaned = input.toString().replace(/[^\d]/g, '');

      // Strip leading zeros except for Italy (ITA) and Ivory Coast (CIV)
      if (selectedCountry.value !== 'ITA' && selectedCountry.value !== 'CIV') {
        cleaned = cleaned.replace(/^0+/, '') || '';
      }
      return cleaned;
    },
    [getSelectedCountry]
  );


  // Form config for FormBuilder
  const formConfig: FormConfig = useMemo(() => {
    // console.log("==emad==","formConfig",countryOptions)
    if (isLoading || countriesList.length === 0) {
      return {
        id: 'international-enter-phone-number',
        initialValues: {},
        sections: [],
      };
    }

    return {
      id: 'international-enter-phone-number',
      initialValues: {
        phoneNumber: contextMobileNumber || '',
        countryCode: defaultCountry,
      },
      sections: [
        {
          name: 'phone-section',
          order: 1,
          fields: [
            {
              name: 'phoneNumber',
              label: {key: 'neoC&P.MobilyNum.Label1'},
              type: FIELD_TYPES.PHONE,
              required: true,
              withCountryCode: true,
              options: countryOptions,
            },
          ],
        },
      ],
    };
  }, [
    isLoading,
    countriesList,
    countryOptions,
    contextMobileNumber,
    country,
    defaultCountry,
  ]);

  const handleValidityChange = useCallback((isValid: boolean) => {
    setIsFormValid(isValid);
  }, []);

  const handleSubmittingChange = useCallback((submitting: boolean) => {
    setIsSubmitting(submitting);
  }, []);

  // Get products by phone number and navigate to products screen
  const getProductsByNumber = useCallback(
    async (phoneNumber: string, countryCode: string) => {
      const selectedCountry = getSelectedCountry(countryCode);
      if (!selectedCountry || !phoneNumber) return;

      setIsSubmitting(true);
      try {
        const cleanedNumber = cleanPhoneNumber(phoneNumber, countryCode);
        const fullNumber = selectedCountry.prefix + cleanedNumber;

        const response = await API.API_Calls.HoiV2.getProductsByNumber({
          phoneNumber: fullNumber,
        });

        if (response.withError === true) {
          throw response;
        }

        // Map products from API response
        const items: InternationalProductType[] = response.body?.items || [];
        const provider: InternationalProviderType = response.body?.provider;

        // Update context
        context.setCountry(selectedCountry);
        context.setMobileNumber(cleanedNumber);
        context.setProvider(provider);
        context.setProducts(items);

        // Navigate to products screen
        if (context.isReorder) {
          (navigation as any).goBack();
        } else {
          (navigation as any).navigate(PrivateRoutes.TELECOM.INTL_V2.PRODUCTS, { screenNameSuffix: INTERNATIONAL_SUFFIX });
        }
      } catch (e: any) {
        const errorCode =
          e.code === API.CONSTANTS.ERRORS.HOI_NOT_FOUND ? e.code : e.errorCode;
        dispatch(SetToast(API.getErrorMessage(errorCode, e), 'danger'));
      } finally {
        setIsSubmitting(false);
      }
    },
    [getSelectedCountry, cleanPhoneNumber, context, navigation, dispatch]
  );

  // Validate phone number against selected country's constraints
  const validatePhoneNumber = useCallback(
    (
      phoneNumber: string,
      countryCode: string
    ): {isValid: boolean; message?: string} => {
      const validateCountry = getSelectedCountry(countryCode);
      if (!validateCountry) {
        return {isValid: false};
      }


      const cleanedNumber = cleanPhoneNumber(phoneNumber, countryCode);
      const {mobileMinLength, mobileMaxLength} = validateCountry;

      if (cleanedNumber.length < mobileMinLength) {
        return {
          isValid: false,
          message: `Phone number must be at least ${mobileMinLength} digits`,
        };
      }

      if (cleanedNumber.length > mobileMaxLength) {
        return {
          isValid: false,
          message: `Phone number must not exceed ${mobileMaxLength} digits`,
        };
      }

      return {isValid: true};
    },
    [getSelectedCountry, cleanPhoneNumber]
  );

  // Handle form submission
  const handleFormSubmit = useCallback(
    async (values: any) => {
      let {phoneNumber, countryCode} = values;
      if (!phoneNumber || !countryCode) return;
      // countryCode = countryCode.replace("+", "")

      // Validate phone number against country constraints
      const validation = validatePhoneNumber(phoneNumber, countryCode);
      if (!validation.isValid) {
        dispatch(
          SetToast(validation.message || 'Invalid phone number', 'danger')
        );
        return;
      }

      const selectedCountryForMatch = getSelectedCountry(countryCode);
      if (selectedCountryForMatch) {
        const cleanedNumber = cleanPhoneNumber(phoneNumber, countryCode);
        const fullNumber = selectedCountryForMatch.prefix + cleanedNumber;
        const matchedContact = TelecomUtils.FindContactByMobile(
          intlContacts,
          fullNumber
        );
        context.setContact(
          matchedContact
            ? {
                name:
                  matchedContact.fullName ||
                  languageUtil.GetVariableTranslation(matchedContact.name),
                mobile: matchedContact.mobile,
                profilePicture:
                  matchedContact.profilePic || matchedContact.img,
              }
            : null
        );
      }

      await getProductsByNumber(phoneNumber, countryCode);
    },
    [
      getProductsByNumber,
      validatePhoneNumber,
      dispatch,
      getSelectedCountry,
      cleanPhoneNumber,
      intlContacts,
      context,
    ]
  );

  // Handle next button press
  const handleNext = useCallback(() => {
    formRef.current?.submitForm();
  }, []);

  const handleContactSelection = useCallback(
    async (contact: any) => {
      const mobile = contact.mobile || '';
      const name =
        contact.fullName || languageUtil.GetVariableTranslation(contact.name);

      // Store contact info in context
      context.setContact({
        name: name,
        mobile: mobile,
        profilePicture: contact.profilePic || contact.img,
      });

      // Try to parse the phone number for country detection
      const isPlus = mobile.startsWith('+');

      if (isPlus && mobile.length > 1) {
        // Try to extract country code from the number
        const numberWithoutPlus = mobile.slice(1);
        // Find matching country by prefix
        const matchingCountry = allCountriesRef.current.find((c) =>
          numberWithoutPlus.startsWith(c.prefix)
        );

        if (matchingCountry) {
          const phoneWithoutPrefix = numberWithoutPlus.slice(
            matchingCountry.prefix.length
          );

          // Call getProductsByNumber directly with parsed values
          await getProductsByNumber(phoneWithoutPrefix, matchingCountry.value);
          contactListSheetRef.current?.close();
          return;
        }

        dispatch(SetToast(t('IntRecharge. AddCont.ErrorMsg5'), 'danger'));
        return;
      }
    },
    [context, getProductsByNumber, dispatch, t]
  );

  // Handle contact selection
  const handleOpenContacts = useCallback(async () => {
    contactListSheetRef.current?.open();
  }, [context, getProductsByNumber]);

  const handleFieldChange = useCallback(
    (fieldName: string, value: any) => {
      if(fieldName === "phoneNumber.countryCode"){
        setSelectedCountry(value)
      }else if (fieldName === 'phoneNumber') {
        const {isValid} = validatePhoneNumber(
          value,
          selectedCountry?.value || defaultCountry
        );

        setIsValidPhoneNumber(isValid);
      }
    },
    [validatePhoneNumber, country, defaultCountry]
  );


  return {
    formConfig,
    formRef,
    isFormValid,
    isSubmitting,
    isLoading,
    isValidPhoneNumber,
    handleFieldChange,
    handleValidityChange,
    handleSubmittingChange,
    handleOpenContacts,
    handleFormSubmit,
    handleNext,
    handleContactSelection,
  };
};

export default useController;
