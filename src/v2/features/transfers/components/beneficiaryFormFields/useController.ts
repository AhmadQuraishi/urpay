/**
 * Controller for BeneficiaryFormFields
 * Self-contained: handles both regular fields and bank cascade fields.
 * - Regular fields: text, enumerated, URL-based dropdowns
 * - Bank fields: city, bank, district, branch with cascade clearing
 */

import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {useFormikContext} from 'formik';
import type {BeneficiaryField} from 'src/v2/features/transfers/api/BeneficiaryRequiredFields.types';
import type {
  ClearDownstreamBankFieldsOptions,
  UseControllerProps,
} from './types';
import {BANK_FIELD_KEYWORDS, FIELD_DATA_TYPES} from './constants';
import {getActiveDependentFieldNames, isBankField} from './utils';
import { Util } from 'urpay/utils';

/** Cascade order by field name. When an earlier name changes, clear all later names. */
const BANK_CASCADE_ORDER = Object.values(BANK_FIELD_KEYWORDS);

const isBankExtraField = (field: BeneficiaryField): boolean => {
  const dataType = field.dataType?.toUpperCase();
  if (!dataType || dataType !== FIELD_DATA_TYPES.SEARCHABLE) return false;
  // For now, all searchable bank-related fields (e.g. IFSC, Account Number) are treated as bank extra fields.
  return true;
};

/** Fields with `creationFieldName` are hidden ('HD') until the field driving them is selected with a matching value, at which point they become 'REQ'. */
const applyDynamicVisibility = (
  fields: BeneficiaryField[],
  values: Record<string, any>
): BeneficiaryField[] => {
  const activeNames = getActiveDependentFieldNames(fields, values);
  return fields.map((field) => {
    if (!['HD', 'HIDDEN'].includes(field.visibility?.toUpperCase() ?? '')) return field;
    const visibility = activeNames.has(field.fieldName) ? 'REQ' : 'HD';
    return field.visibility === visibility ? field : {...field, visibility};
  });
};

/** Sorts fields by displayOrder (ascending). Fields without displayOrder go last (999). */
const sortByDisplayOrder = (
  fields: BeneficiaryField[] = []
): BeneficiaryField[] =>
  [...fields].sort((a, b) => (a.displayOrder ?? 999) - (b.displayOrder ?? 999));

/**
 * When an upstream bank field changes, clears all downstream fields by name.
 * Uses BANK_CASCADE_ORDER; no loop over bankFields array, no index dependency.
 */
const clearDownstreamBankFieldsOnChange = (
  options: ClearDownstreamBankFieldsOptions
) => {
  const {
    currentBankFieldValues,
    previousBankFieldValuesRef,
    setFieldValue,
    setTouched,
    setError,
    onCleared,
  } = options;

  const previous = previousBankFieldValuesRef.current || {};
  let indexOfChanged = -1;
  for (let i = 0; i < BANK_CASCADE_ORDER.length; i += 1) {
    const name = BANK_CASCADE_ORDER[i];
    if (previous[name] !== currentBankFieldValues[name]) {
      indexOfChanged = i;
      break;
    }
  }

  const clearedNames: string[] = [];
  if (indexOfChanged >= 0) {
    for (let i = indexOfChanged + 1; i < BANK_CASCADE_ORDER.length; i += 1) {
      const name = BANK_CASCADE_ORDER[i];
      if (currentBankFieldValues[name]) {
        clearedNames.push(name);
        setFieldValue(name, '', false);
        setTouched(name, true, false);
        setError(name, undefined);
      }
    }
    onCleared?.(clearedNames);
  }

  previousBankFieldValuesRef.current = {...currentBankFieldValues};
};

/**
 * Controller for BeneficiaryFormFields.
 * Splits fields into regular and bank fields, and handles cascade clearing when bank fields change.
 */
const useController = ({fields}: UseControllerProps) => {
  const formik = useFormikContext<Record<string, any>>();
  const previousValuesRef = useRef<Record<string, any>>({});
  const [clearedVersions, setClearedVersions] = useState<
    Record<string, number>
  >({});
  const [isBankLockedByIfsc, setIsBankLockedByIfsc] = useState(false);
  /** true after successful IFSC URL search; false after user changes bank dropdowns */
  const [isIFSCActive, setIsIFSCActive] = useState(false);
  /** true while IFSC URL lookup is in flight — bank dropdowns show skeleton */
  const [isIfscBankLookupLoading, setIsIfscBankLookupLoading] =
    useState(false);
  /** All fields as array. Empty array if null/undefined. Handles both array and object (flattens). */
  const rawFields = useMemo(
    () =>
      Array.isArray(fields)
        ? fields
        : fields && typeof fields === 'object'
          ? Object.values(fields).flat()
          : [],
    [fields]
  );

  /** rawFields with dynamic visibility resolved based on current form values. */
  const allFields = useMemo(
    () => applyDynamicVisibility(rawFields, formik.values),
    [rawFields, formik.values]
  );

  /** Detect mobile country code + number pair for combined rendering. */
  const mobileCountryCodePair = useMemo(() => {
    if (!allFields?.length) return null;
    const mobileCountryCodePairs = Util.RemoteConfig.getInternationalTransferConfig()?.mobileCountryCodePairs ?? [];
    for (const pair of mobileCountryCodePairs) {
      const countryCodeField = allFields.find(
        (f) => f.fieldName === pair.countryCodeFieldName,
      );
      // Several variants (e.g. per wallet operator) can share the same countryCodeFieldName;
      // only pick the one currently active — MobileCountryCodeFieldItem doesn't check visibility itself.
      const numberField = allFields.find(
        (f) => f.fieldName === pair.numberFieldName && f.visibility !== 'HD',
      );
      if (countryCodeField && numberField) {
        return {countryCodeField, walletNumberField: numberField};
      }
    }
    return null;
  }, [allFields]);

  /** Field names in the mobile pair, used to exclude them from regularFields. */
  const mobileCountryCodePairNames = useMemo(
    () =>
      mobileCountryCodePair
        ? new Set([
            mobileCountryCodePair.countryCodeField.fieldName,
            mobileCountryCodePair.walletNumberField.fieldName,
          ])
        : new Set<string>(),
    [mobileCountryCodePair],
  );

  /** Non-bank fields (text, enumerated, URL dropdowns) sorted by displayOrder. Excludes bank extra fields (IFSC, AccountNumber) and mobile country code pair. */
  const regularFields = useMemo(() => {
    if (!allFields?.length) return [];
    const filtered = allFields.filter(
      (f) =>
        !isBankField(f) &&
        !isBankExtraField(f) &&
        !mobileCountryCodePairNames.has(f.fieldName),
    );
    return sortByDisplayOrder(filtered);
  }, [allFields, mobileCountryCodePairNames]);

  /** Bank cascade fields (city, bank, district, branch) sorted by displayOrder. */
  const bankFields = useMemo(() => {
    if (!allFields?.length) return [];
    const filtered = allFields.filter(isBankField);
    return sortByDisplayOrder(filtered);
  }, [allFields]);

  /** Bank extra fields (IFSC, AccountNumber). Not part of cascade dropdowns. */
  const bankExtraFields = useMemo(() => {
    if (!allFields?.length) return [];
    return allFields.filter(isBankExtraField);
  }, [allFields]);

  /** Snapshot of current bank field values by name (BANK_CASCADE_ORDER). Used to detect changes and trigger cascade clearing. */
  const watchedValues = useMemo(() => {
    const bankFieldValues: Record<string, any> = {};
    for (const name of BANK_CASCADE_ORDER) {
      bankFieldValues[name] = formik.values?.[name];
    }
    return bankFieldValues;
  }, [formik.values]);

  // Only consider actually rendered bank fields for IFSC disabling / reverse fill
  const allVisibleBankFieldsFilled = useMemo(() => {
    if (!bankFields.length) return false;
    return bankFields.every((field) => {
      const name = field.fieldName;
      if (!name) return false;
      const value = formik.values?.[name];
      if (value === undefined || value === null) return false;
      if (typeof value === 'string' && value.trim() === '') return false;
      return true;
    });
  }, [bankFields, formik.values]);

  // All searchable extra fields (e.g. IFSC, BANK_ROUTING_NUMBER when configured as SEARCHABLE)
  const searchableExtraFieldNames = useMemo(
    () =>
      bankExtraFields
        .filter(
          (f) => f.dataType?.toUpperCase() === FIELD_DATA_TYPES.SEARCHABLE
        )
        .map((f) => f.fieldName)
        .filter((name): name is string => !!name),
    [bankExtraFields]
  );

  const disabledExtraFieldNames = useMemo(
    () =>
      allVisibleBankFieldsFilled && !isIFSCActive
        ? searchableExtraFieldNames
        : [],
    [allVisibleBankFieldsFilled, isIFSCActive, searchableExtraFieldNames]
  );

  const handleSearchResult = useCallback((success: boolean) => {
    setIsBankLockedByIfsc(success);
  }, []);

  /** Runs when bank field values change. Clears downstream fields when an upstream one changes (by name). */
  useEffect(() => {
    // When bank fields are locked by IFSC lookup, skip cascade clearing but keep snapshot in sync
    if (isBankLockedByIfsc) {
      previousValuesRef.current = {...watchedValues};
      return;
    }
    clearDownstreamBankFieldsOnChange({
      currentBankFieldValues: watchedValues,
      previousBankFieldValuesRef: previousValuesRef,
      setFieldValue: formik.setFieldValue,
      setTouched: formik.setFieldTouched,
      setError: formik.setFieldError,
      onCleared: (fieldNames) => {
        setClearedVersions((prev) => {
          const next = {...prev};
          fieldNames.forEach((name) => (next[name] = (prev[name] ?? 0) + 1));
          return next;
        });
      },
    });
  }, [formik.values, watchedValues, isBankLockedByIfsc]);

  return {
    regularFields,
    bankFields,
    bankExtraFields,
    mobileCountryCodePair,
    hasRegularFields: regularFields.length > 0,
    hasBankFields: bankFields.length > 0,
    clearedVersions,
    disableBankFields: isBankLockedByIfsc,
    disabledExtraFieldNames,
    handleSearchResult,
    setIsIFSCActive,
    isIfscBankLookupLoading,
    setIsIfscBankLookupLoading,
  };
};

export default useController;
