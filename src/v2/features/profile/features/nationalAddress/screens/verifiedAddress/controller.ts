import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/core';
import { t } from 'i18next';
import _ from 'lodash';
import i18n from 'src/i18next/i18n';
import API from 'urpay/api';
import { Util } from 'urpay/utils/index';
import { getUserAddress, getUserConsumerId } from 'urpay/redux/redux.selectors';
import { SetToast } from 'urpay/redux/redux.actions/setToast';
import {
  FormConfig,
  FormField,
  ValidationRule,
} from 'src/v2/components/organisms/formBuilder/types';
import { ValidationSchemaBuilder } from 'src/v2/components/organisms/formBuilder/utils/validationBuilder';
import { LabelTranslationType } from 'src/v2/components/atoms/text';
import { analytics } from 'src/analytics';

// ============================================================================
// Types
// ============================================================================

interface CityListItem {
  label: string;
  value: string;
}

interface Controllers {
  isGeneralEnabled: boolean;
  isDatalakeEnabled: boolean;
  isNeoteckEnabled: boolean;
}

type ActionType = 'VERIFIED_SOURCE_UPDATE' | 'MANUAL_UPDATE';
type VerificationSourceType = 'SPL_NEOTEK';

interface ApiParams {
  action: ActionType | undefined;
  verificationSource: VerificationSourceType | undefined;
}

interface FieldDisabledState {
  buildingNo: boolean;
  unitNO: boolean;
  additionalNo: boolean;
  streetName: boolean;
  district: boolean;
  city: boolean;
  region: boolean;
  postalCode: boolean;
}

interface AddressType {
  unitNumber: string;
  city: string;
  district: string;
  streetName: string;
  postalCode: string;
  additionalNumber: string;
  buildingNumber: string;
  region: string;
  addressVerifiedSource?: string | null;
}

// ============================================================================
// Constants
// ============================================================================

const INITIAL_CONTROLLERS: Controllers = {
  isGeneralEnabled: false,
  isDatalakeEnabled: false,
  isNeoteckEnabled: false,
};

const ALL_FIELDS_ENABLED: FieldDisabledState = {
  buildingNo: false,
  unitNO: false,
  additionalNo: false,
  streetName: false,
  district: false,
  city: false,
  region: false,
  postalCode: false,
};

const ALL_FIELDS_DISABLED: FieldDisabledState = {
  buildingNo: true,
  unitNO: true,
  additionalNo: true,
  streetName: true,
  district: true,
  city: true,
  region: true,
  postalCode: true,
};

const ADDRESS_ERROR_CODES = [
  'E700118', // ADDRESS_NOT_EXISTS
  'E700109', // NA_RATE_LIMIT_EXCEEDED
  'E700110', // INVALID_ADDRESS
];

// ============================================================================
// Validation Rules
// ============================================================================

const BUILDING_NO_VALIDATION: ValidationRule[] = [
  {
    type: 'pattern',
    pattern: '^\\d{4}$',
    message: { key: 'profile.messages.15' },
  },
];

const UNIT_NO_VALIDATION: ValidationRule[] = [
  {
    type: 'pattern',
    pattern: '^\\d{1,10}$',
    message: { key: 'profile.messages.16' },
  },
];

const ADDITIONAL_NO_VALIDATION: ValidationRule[] = [
  {
    type: 'pattern',
    pattern: '^\\d{4}$',
    message: { key: 'profile.messages.17' },
  },
];

const STREET_NAME_VALIDATION: ValidationRule[] = [
  { type: 'minLength', value: 1, message: { key: 'profile.messages.18' } },
  { type: 'maxLength', value: 35, message: { key: 'profile.messages.18' } },
];

const DISTRICT_VALIDATION: ValidationRule[] = [
  { type: 'minLength', value: 1, message: { key: 'profile.messages.19' } },
  { type: 'maxLength', value: 35, message: { key: 'profile.messages.19' } },
];

const REGION_VALIDATION: ValidationRule[] = [
  { type: 'minLength', value: 1, message: { key: 'profile.messages.19' } },
  { type: 'maxLength', value: 50, message: { key: 'profile.messages.19' } },
];

const POSTAL_CODE_VALIDATION: ValidationRule[] = [
  {
    type: 'pattern',
    pattern: '^\\d{5}$',
    message: { key: 'profile.messages.21' },
  },
];

// ============================================================================
// Helpers
// ============================================================================

const mapAddressToFormValues = (address: AddressType | null | undefined) => ({
  buildingNo: address?.buildingNumber || '',
  unitNO: address?.unitNumber || '',
  additionalNo: address?.additionalNumber || '',
  streetName: address?.streetName || '',
  district: address?.district || '',
  city: address?.city || '',
  region: address?.region || '',
  postalCode: address?.postalCode || '',
});

const buildDisabledStateFromAddress = (
  address: AddressType
): FieldDisabledState => ({
  buildingNo: !!address.buildingNumber,
  unitNO: !!address.unitNumber,
  additionalNo: !!address.additionalNumber,
  streetName: !!address.streetName,
  district: !!address.district,
  city: !!address.city,
  region: !!address.region,
  postalCode: !!address.postalCode,
});

const shouldEnableVerifiedFlow = (controllers: Controllers): boolean => {
  const { isGeneralEnabled, isDatalakeEnabled, isNeoteckEnabled } = controllers;
  return (
    (isGeneralEnabled && (isDatalakeEnabled || isNeoteckEnabled)) ||
    (!isGeneralEnabled && isDatalakeEnabled)
  );
};

// Shared field definitions so the same rules drive the UI and the
// SPL-returned-address completeness check (mirrors old Util.FormValidations.address)
const buildAddressFields = (
  disabledState: FieldDisabledState,
  cities: CityListItem[]
): FormField[] => [
  {
    order: 0,
    name: 'buildingNo',
    label: { key: 'neopProfile.Address.Placeholder6' },
    placeholder: t('neopProfile.Address.Placeholder6'),
    type: 'text',
    required: true,
    disabled: disabledState.buildingNo,
    validation: BUILDING_NO_VALIDATION,
    keyboardType: 'phone-pad',
  },
  {
    order: 1,
    name: 'unitNO',
    label: { key: 'neopProfile.Address.Placeholder5' },
    placeholder: t('neopProfile.Address.Placeholder5'),
    type: 'text',
    required: true,
    disabled: disabledState.unitNO,
    validation: UNIT_NO_VALIDATION,
    keyboardType: 'phone-pad',
  },
  {
    order: 2,
    name: 'additionalNo',
    label: { key: 'neopProfile.Address.Placeholder2' },
    placeholder: t('neopProfile.Address.Placeholder2'),
    type: 'text',
    required: true,
    disabled: disabledState.additionalNo,
    validation: ADDITIONAL_NO_VALIDATION,
    keyboardType: 'phone-pad',
  },
  {
    order: 3,
    name: 'streetName',
    label: { key: 'neopProfile.Address.Placeholder7' },
    placeholder: t('neopProfile.Address.Placeholder7'),
    type: 'text',
    required: true,
    disabled: disabledState.streetName,
    validation: STREET_NAME_VALIDATION,
  },
  {
    order: 4,
    name: 'district',
    label: { key: 'neopProfile.Address.Placeholder4' },
    placeholder: t('neopProfile.Address.Placeholder4'),
    type: 'text',
    required: true,
    disabled: disabledState.district,
    validation: DISTRICT_VALIDATION,
  },
  {
    order: 5,
    name: 'city',
    label: { key: 'neopProfile.Address.Placeholder3' },
    placeholder: t('neopProfile.Address.Placeholder3'),
    type: 'select',
    required: true,
    disabled: disabledState.city,
    options: cities,
    searchable: true,
    searchPlaceholderKey: 'NationalAddress.SearchPlaceHolder',
  },
  {
    order: 6,
    name: 'region',
    label: { key: 'neopProfile.Address.Placeholder8' },
    placeholder: t('neopProfile.Address.Placeholder8'),
    type: 'text',
    required: true,
    disabled: disabledState.region,
    validation: REGION_VALIDATION,
  },
  {
    order: 7,
    name: 'postalCode',
    label: { key: 'neopProfile.Address.Placeholder1' },
    placeholder: t('neopProfile.Address.Placeholder1'),
    type: 'text',
    required: true,
    disabled: disabledState.postalCode,
    validation: POSTAL_CODE_VALIDATION,
    keyboardType: 'phone-pad',
  },
];

// ============================================================================
// Hook
// ============================================================================

const useController = (
  close?: () => void,
  onSubmit?: (values: any) => void,
  onAddressNotFound?: () => void
) => {
  const dispatch = useDispatch();
  const userConsumerId = useSelector(getUserConsumerId);
  const navigation = useNavigation();
  const address: AddressType | null | undefined = useSelector(getUserAddress);

  // City list
  const [cityList, setCityList] = useState<CityListItem[]>([]);

  // Controllers & eligibility
  const [isEligible, setIsEligible] = useState<boolean>(
    Util.Functions.isEligibleForSPL()
  );
  const [controllers, setControllers] =
    useState<Controllers>(INITIAL_CONTROLLERS);
  const apiParams = useRef<ApiParams>({
    action: undefined,
    verificationSource: undefined,
  });

  // Field disabled state
  const [fieldDisabledState, setFieldDisabledState] =
    useState<FieldDisabledState>(ALL_FIELDS_ENABLED);

  // Two-step flow state
  const [hasFetchedAddress, setHasFetchedAddress] = useState<boolean>(false);

  // Refresh state
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);

  // Computed values
  const isVerified = useMemo(
    () => !!(address && address.addressVerifiedSource),
    [address]
  );

  const eitherFlagEnabled = useMemo(
    () => controllers.isDatalakeEnabled || controllers.isNeoteckEnabled,
    [controllers]
  );

  // ========================================================================
  // Fetch cities
  // ========================================================================

  const getCities = useCallback(async () => {
    try {
      const response = await API.API_Calls.General.getLOVs({
        listID: '011',
        _limit: -1,
      });
      const cities: CityListItem[] = response.map((city: any) => ({
        label: i18n.language === 'ar' ? city.name_ar : city.name_en,
        value: city.val4,
      }));
      setCityList(cities);
    } catch {
      dispatch(SetToast(t('profile.messages.13'), 'danger'));
    }
  }, [dispatch]);

  // ========================================================================
  // Fetch controllers
  // ========================================================================

  const fetchControllers = useCallback(async () => {
    if (!isEligible) return;

    try {
      const response =
        await API.API_Calls.ConsumerMng.getNationalAddressControllersInquiry();

      if (response.withError || !response.body) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        setControllers(INITIAL_CONTROLLERS);
        return;
      }

      const controllersData: Controllers = response.body;
      setControllers(controllersData);

      if (shouldEnableVerifiedFlow(controllersData)) {
        apiParams.current = {
          action: 'VERIFIED_SOURCE_UPDATE',
          verificationSource: 'SPL_NEOTEK',
        };
      } else {
        setIsEligible(false);
        apiParams.current = {
          action: undefined,
          verificationSource: undefined,
        };
      }
    } catch (error: any) {
      dispatch(SetToast(API.getErrorMessage(error.errorCode), 'danger'));
      console.error(error);
      setControllers(INITIAL_CONTROLLERS);
    }
  }, [isEligible, dispatch]);

  // ========================================================================
  // Initialize
  // ========================================================================

  useEffect(() => {
    getCities();
  }, [getCities]);

  useEffect(() => {
    fetchControllers();
  }, [fetchControllers]);

  // Lock all fields when eligible and either flag is enabled
  useEffect(() => {
    if (isEligible && eitherFlagEnabled) {
      setFieldDisabledState(ALL_FIELDS_DISABLED);
    } else {
      setFieldDisabledState(ALL_FIELDS_ENABLED);
    }
  }, [isEligible, eitherFlagEnabled]);

  // ========================================================================
  // Enable empty fields after SPL fetch
  // ========================================================================

  const enableEmptyFields = useCallback(
    (updatedAddress: AddressType, fetchedState: boolean) => {
      const disabledState = buildDisabledStateFromAddress(updatedAddress);
      setFieldDisabledState(disabledState);

      // Update API params
      if (shouldEnableVerifiedFlow(controllers)) {
        apiParams.current = {
          action: fetchedState ? 'MANUAL_UPDATE' : 'VERIFIED_SOURCE_UPDATE',
          verificationSource: 'SPL_NEOTEK',
        };
      } else {
        apiParams.current = {
          action: undefined,
          verificationSource: undefined,
        };
      }
    },
    [controllers]
  );

  // ========================================================================
  // Error handling
  // ========================================================================

  const handleError = useCallback((error: any, values: Record<string, any>) => {
    if (ADDRESS_ERROR_CODES.includes(error.errorCode)) {
      if (typeof onAddressNotFound === 'function') {
        onAddressNotFound();
      }
      setFieldDisabledState({
        buildingNo: !!values.buildingNo,
        unitNO: !!values.unitNO,
        additionalNo: !!values.additionalNo,
        streetName: !!values.streetName,
        district: !!values.district,
        city: !!values.city,
        region: !!values.region,
        postalCode: !!values.postalCode,
      });
      apiParams.current = {
        action: undefined,
        verificationSource: undefined,
      };
      setHasFetchedAddress((prev) => !prev);
    }
  }, []);

  // ========================================================================
  // Pull-to-refresh
  // ========================================================================

  const onRefresh = useCallback(async () => {
    setIsRefreshing(true);
    try {
      await Util.SharedProcess.GetConsumerDetails(userConsumerId);
    } catch (error: any) {
      dispatch(SetToast(API.getErrorMessage(error.errorCode), 'danger'));
      console.error(error);
    } finally {
      setIsRefreshing(false);
    }
  }, [userConsumerId, dispatch]);

  // ========================================================================
  // Submit handler
  // ========================================================================

  const onSubmitData = useCallback(
    async (values: any) => {
      try {
        const city = _.find(cityList, { value: values.city });

        // Build request params
        let params: Record<string, any> = {
          consumerId: userConsumerId,
          city: city?.value,
          unitNumber: values.unitNO || undefined,
          streetName: values.streetName || undefined,
          postalCode: values.postalCode || undefined,
          country: 'SAU',
          region: values.region || undefined,
          district: values.district || undefined,
          buildingNumber: values.buildingNo || undefined,
          additionalNumber: values.additionalNo || undefined,
        };

        // For eligible users, apply API params
        if (isEligible) {
          if (apiParams.current.action) {
            if (apiParams.current.action === 'VERIFIED_SOURCE_UPDATE') {
              // First submit: send only consumerId + action params (no address data)
              params = { consumerId: userConsumerId };
            }
            params.action = apiParams.current.action;
          }
          if (apiParams.current.verificationSource) {
            params.verificationSource = apiParams.current.verificationSource;
          }
        }

        const response = await API.API_Calls.ConsumerMng.AddressUpdate(
          params as any
        );

        if (response.withError) {
          analytics.logScreenView('NationalAddress.UpdateFailure');
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          handleError(response, values);
          return;
        }
        analytics.logScreenView('NationalAddress.UpdateSuccess');

        // Fetch updated consumer details
        const data: any = await Util.SharedProcess.GetConsumerDetails(
          userConsumerId
        );

        // Handle eligible user flow
        if (isEligible) {
          let newHasFetchedValue = !hasFetchedAddress;

          // Validate the returned address against the form rules —
          // if fully valid, skip second step (mirrors old yup schema.validate)
          const returnedValues = data?.consumerAddress
            ? mapAddressToFormValues(data.consumerAddress)
            : null;

          if (returnedValues) {
            const addressSchema = ValidationSchemaBuilder.buildSchema(
              buildAddressFields(ALL_FIELDS_ENABLED, cityList)
            );
            try {
              await addressSchema.validate(returnedValues, {
                abortEarly: false,
              });
              setHasFetchedAddress(false);
              newHasFetchedValue = false;
            } catch {
              setHasFetchedAddress(newHasFetchedValue);
            }
          } else {
            setHasFetchedAddress(newHasFetchedValue);
          }

          if (data?.consumerAddress) {
            enableEmptyFields(data.consumerAddress, newHasFetchedValue);
          }

          // Show success and close on final submit
          if (!newHasFetchedValue) {
            dispatch(SetToast(t('profile.messages.10'), 'success'));
            if (typeof onSubmit === 'function') {
              onSubmit({
                additionalNo: values.additionalNo || undefined,
                buildingNo: values.buildingNo,
                city: city || { label: '', value: '' },
                region: values.region || undefined,
                district: values.district,
                isDefault: values.isDefault === 'true',
                postalCode: values.postalCode,
                streetName: values.streetName,
                unitNO: values.unitNO,
              });
              close?.();
            } else {
              navigation.goBack();
            }
          }
        } else {
          // Non-eligible fallback (controllers didn't meet threshold)
          dispatch(SetToast(t('profile.messages.10'), 'success'));
          if (typeof onSubmit === 'function') {
            onSubmit({
              additionalNo: values.additionalNo || undefined,
              buildingNo: values.buildingNo,
              city: city || { label: '', value: '' },
              region: values.region || undefined,
              district: values.district,
              isDefault: values.isDefault === 'true',
              postalCode: values.postalCode,
              streetName: values.streetName,
              unitNO: values.unitNO,
            });
            close?.();
          } else {
            navigation.goBack();
          }
        }
      } catch (error: any) {
        analytics.logScreenView('NationalAddress.UpdateFailure');
        dispatch(SetToast(API.getErrorMessage(error.errorCode), 'danger'));
        console.error(error);
        handleError(error, values);
      }
    },
    [
      isEligible,
      hasFetchedAddress,
      cityList,
      userConsumerId,
      dispatch,
      handleError,
      enableEmptyFields,
      onSubmit,
      close,
      navigation,
    ]
  );

  // ========================================================================
  // Dynamic button label
  // ========================================================================

  const submitButtonLabel: LabelTranslationType = useMemo(() => {
    if (isEligible && !hasFetchedAddress && eitherFlagEnabled) {
      return { key: 'Update.Button' };
    }
    return { key: 'SaveChanges.Button' };
  }, [isEligible, hasFetchedAddress, eitherFlagEnabled]);

  // ========================================================================
  // Form config (reactive to field disabled state)
  // ========================================================================

  const formConfig: FormConfig = useMemo(() => {
    const fields: FormField[] = buildAddressFields(
      fieldDisabledState,
      cityList
    );

    return {
      id: `verifiedAddressForm-${hasFetchedAddress ? 'fetched' : 'initial'}`,
      initialValues: mapAddressToFormValues(address),
      sections: [
        {
          name: 'address',
          order: 0,
          fields,
        },
      ],
    };
  }, [cityList, address, fieldDisabledState, hasFetchedAddress]);

  // Whether we're on the first step (SPL fetch) — button should always be enabled
  const isFirstStep = useMemo(
    () => isEligible && !hasFetchedAddress && eitherFlagEnabled,
    [isEligible, hasFetchedAddress, eitherFlagEnabled]
  );

  return {
    formConfig,
    onSubmitData,
    submitButtonLabel,
    isVerified,
    isRefreshing,
    onRefresh,
    isFirstStep,
  };
};

export default useController;
