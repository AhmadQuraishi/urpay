import {useCallback, useEffect, useMemo, useRef} from 'react';
import {useTranslation} from 'react-i18next';
import {useField, useFormikContext} from 'formik';
import {getEnumeratedOptions, getKeyboardType, getFieldLabel, getValueFromSelected} from '../../utils';
import {getDialCodeFromISO3} from '../../utils/getDialCodeFromISO3';
import {useDynamicFieldOptions} from '../../hooks/useDynamicFieldOptions';
import type {MobileCountryCodeFieldItemProps} from '../../types';

/**
 * Enriches the country code field with dial code as an enumerated value
 * when the field has no options but has a validationRegEx.
 */
const useEnrichedCountryCodeField = (
  countryCodeField: MobileCountryCodeFieldItemProps['countryCodeField'],
  countryCode?: string,
) => {
  const ccHasRegex = !!countryCodeField.validationRegEx;

  return useMemo(() => {
    const hasEnumerated =
      countryCodeField.enumerated === true ||
      (countryCodeField.enumerated as any) === 'true' ||
      (countryCodeField.enumeratedValues?.length ?? 0) > 0;
    const hasUrl = !!countryCodeField.url?.length;

    if (!hasEnumerated && !hasUrl && countryCode && ccHasRegex) {
      const dialCode = getDialCodeFromISO3(countryCode);
      if (dialCode) {
        const regex = new RegExp(countryCodeField.validationRegEx!);
        if (regex.test(dialCode)) {
          return {
            ...countryCodeField,
            enumerated: true,
            enumeratedValues: [{label: `+${dialCode}`, value: dialCode}],
          };
        }
      }
    }
    return countryCodeField;
  }, [countryCodeField, countryCode, ccHasRegex]);
};

/**
 * Handles auto-selecting a single country code option.
 */
const useAutoSelectSingleOption = (
  ccOptions: any[],
  ccHasEnumerated: boolean,
  ccHasUrl: boolean,
  ccFormikFieldValue: string,
  handleCountryCodeChange: (selected: any, data: any) => void,
) => {
  const hasAutoSelected = useRef(false);
  const prevOptionsKey = useRef('');

  const ccOptionsKey = ccOptions?.length
    ? ccOptions.map((o: any) => o?.value ?? o).join(',')
    : '';

  useEffect(() => {
    if (!ccOptionsKey || (!ccHasEnumerated && !ccHasUrl)) return;

    if (ccOptionsKey !== prevOptionsKey.current) {
      prevOptionsKey.current = ccOptionsKey;
      hasAutoSelected.current = false;
    }

    if (ccOptions?.length === 1 && hasAutoSelected.current && !ccFormikFieldValue) {
      hasAutoSelected.current = false;
    }

    if (ccOptions?.length !== 1 || hasAutoSelected.current) return;

    hasAutoSelected.current = true;
    const singleOption = ccOptions[0];
    const timer = setTimeout(() => {
      handleCountryCodeChange(singleOption?.value ?? singleOption, singleOption);
    }, 50);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ccOptionsKey, ccFormikFieldValue]);
};

export const useController = ({
  countryCodeField,
  walletNumberField,
  loading = false,
  countryCode,
  currencyCode,
  deliveryOption,
  disabled = false,
}: MobileCountryCodeFieldItemProps) => {
  const {t} = useTranslation();
  const formikContext = useFormikContext<Record<string, any>>();
  const {values} = formikContext;

  // Formik bindings
  const countryCodeFieldName = countryCodeField.fieldName;
  const [ccFormikField, , ccFormikHelpers] = useField(countryCodeFieldName);
  const [, , ccOptionsHelpers] = useField(`${countryCodeFieldName}_option`);

  const walletNumberFieldName = walletNumberField.fieldName;
  const [wnFormikField, wnFormikMeta, wnFormikHelpers] = useField(walletNumberFieldName);

  // Enrich field with dial code if needed
  const enrichedField = useEnrichedCountryCodeField(countryCodeField, countryCode);

  // Resolve options
  const ccEnumeratedValue = enrichedField.enumerated as any;
  const ccHasEnumerated =
    ccEnumeratedValue === true ||
    ccEnumeratedValue === 'true' ||
    (enrichedField.enumeratedValues?.length ?? 0) > 0;
  const ccHasUrl = !!enrichedField.url?.length;

  const ccEnumeratedOptions = ccHasEnumerated ? getEnumeratedOptions(enrichedField) : [];
  const {
    options: ccDynamicOptions,
    loading: ccOptionsLoading,
    fetchData: ccDynamicFetchData,
  } = useDynamicFieldOptions({
    field: enrichedField,
    formValues: values,
    countryCode,
    currencyCode,
    deliveryOption,
    mtoType: enrichedField.mtoKey || '',
    usePagination: ccHasUrl && !ccHasEnumerated,
  });

  const ccOptions = ccHasEnumerated ? ccEnumeratedOptions : ccDynamicOptions;

  // Handlers
  const handleCountryCodeChange = useCallback(
    (selected: string | any, data: any) => {
      ccFormikHelpers.setValue(getValueFromSelected(selected), false);
      ccOptionsHelpers.setValue(data, false);
      ccFormikHelpers.setTouched(true, false);
      ccFormikHelpers.setError(undefined);
    },
    [ccFormikHelpers, ccOptionsHelpers],
  );

  const handleCcTextChange = useCallback(
    (text: string) => {
      ccFormikHelpers.setValue(text, true);
      ccFormikHelpers.setTouched(true, true);
    },
    [ccFormikHelpers],
  );

  const handleWnTextChange = useCallback(
    (text: string) => {
      wnFormikHelpers.setValue(text, true);
      wnFormikHelpers.setTouched(true, true);
    },
    [wnFormikHelpers],
  );

  // Auto-select single option
  useAutoSelectSingleOption(
    ccOptions,
    ccHasEnumerated,
    ccHasUrl,
    ccFormikField.value,
    handleCountryCodeChange,
  );

  // Derived values
  const ccIsDropdown = ccHasEnumerated || ccHasUrl;
  const ccLabel = getFieldLabel(countryCodeField, countryCodeFieldName, t);
  const ccUsePaginated = ccHasUrl && !ccHasEnumerated && !!ccDynamicFetchData;
  const wnLabel = getFieldLabel(walletNumberField, walletNumberFieldName, t);

  const inlineCcOptions = useMemo(
    () =>
      (ccOptions || []).map((opt: any) => ({
        ...opt,
        displayCode: `+${opt.value}`,
      })),
    [ccOptions],
  );

  const flagIconName = useMemo(
    () => (countryCode ? `flags#${countryCode}` : undefined),
    [countryCode],
  );

  const wnKeyboardType = useMemo(
    () => getKeyboardType(walletNumberField.dataType) || 'phone-pad',
    [walletNumberField.dataType],
  );

  const wnMaxLength = useMemo(
    () =>
      typeof walletNumberField.fieldMax === 'number'
        ? walletNumberField.fieldMax
        : undefined,
    [walletNumberField.fieldMax],
  );

  const wnInputHintKey = useMemo(
    () =>
      walletNumberField?.exampleFormat
        ? {key: walletNumberField.exampleFormat}
        : undefined,
    [walletNumberField?.exampleFormat],
  );

  return {
    formikContext,
    ccIsDropdown,
    ccLabel,
    ccUsePaginated,
    ccFormikField,
    ccOptionsLoading,
    ccDynamicFetchData,
    inlineCcOptions,
    flagIconName,
    handleCountryCodeChange,
    handleCcTextChange,
    wnFormikField,
    wnFormikMeta,
    wnLabel,
    wnKeyboardType,
    wnMaxLength,
    wnInputHintKey,
    handleWnTextChange,
    loading,
    disabled,
  };
};
