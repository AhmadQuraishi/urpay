/**
 * Controller hook for Bank Field
 * Handles all business logic: bank reference lookup, mutual exclusivity, auto-fill
 * Uses new structure: fields.reference, fields.bank, fields.branch
 */

import {useState, useEffect, useCallback, useMemo, useRef} from 'react';
import {useTranslation} from 'react-i18next';
import {useFormikContext} from 'formik';
import API from 'src/api';
import {parseRequestUrl} from 'src/v2/features/transfers/business/utils/requestUrlParser';

interface IBankFieldControllerProps {
  field: any;
  formValues?: Record<string, any>;
  disabled?: boolean;
  setFieldValue?: (fieldName: string, value: any) => void;
  referenceCodeFieldName?: string;
  bankFieldName?: string;
  branchFieldName?: string;
  referenceCodeLookupApiUrl?: string;
  countryCode?: string;
  mtoType?: string;
}

interface IBankDetails {
  bank: {
    bankId: string;
    bankNameEn?: string;
    bankNameAr?: string;
  };
  branch: {
    branchCode: string;
    branchId?: string;
    id?: string;
    branchEnglishName?: string;
    branchArabicName?: string;
    routingCode?: string;
  };
  district?: {
    districtCode: string;
  };
}

export function useBankFieldController({
  field,
  formValues: externalFormValues,
  disabled = false,
  setFieldValue: externalSetFieldValue,
  referenceCodeFieldName,
  bankFieldName,
  branchFieldName,
  referenceCodeLookupApiUrl,
  countryCode,
  mtoType,
}: IBankFieldControllerProps) {
  const {i18n} = useTranslation();
  const language = i18n.language || 'en';

  // Read from new structure (fields.*)
  const fields = (field as any).fields;
  if (!fields) {
    throw new Error(
      'Bank field must have fields.reference, fields.bank, and/or fields.branch'
    );
  }

  // Get field names from new structure
  const referenceFieldName =
    fields.reference?.name ||
    referenceCodeFieldName ||
    'RECEIVERBANKIDENTIFIER';
  const finalBankFieldName = fields.bank?.name || bankFieldName || 'bankId';
  const finalBranchFieldName =
    fields.branch?.name || branchFieldName || 'branchId';

  // Get reference lookup URL from new structure
  const getReferenceLookupUrl = () => {
    if (fields.reference?.request?.url) {
      const {baseUrl} = parseRequestUrl(fields.reference.request.url);
      return baseUrl;
    }
    return referenceCodeLookupApiUrl || 'v1/moneygram/banks/ifsc-lookup';
  };
  const finalReferenceCodeLookupApiUrl = getReferenceLookupUrl();

  // Get Formik context for form values
  const formikContext = useFormikContext<any>();

  // CRITICAL: Always use formikContext.values when available (it's reactive and updates immediately)
  const formValues = formikContext?.values ?? externalFormValues ?? {};

  // Use external setFieldValue if provided (wraps onFieldChange), otherwise use Formik's
  const setFieldValue = externalSetFieldValue || formikContext?.setFieldValue;

  // Read values directly from formValues
  const bankReferenceValue = formValues[referenceFieldName] || '';
  const bankValue = formValues[finalBankFieldName] || '';
  const branchValue = formValues[finalBranchFieldName] || '';

  const [isLoadingBankReference, setIsLoadingBankReference] = useState(false);
  const [bankReferenceLookupData, setBankReferenceLookupData] =
    useState<IBankDetails | null>(null);

  // Get bank options directly from field config (populated by useDynamicOptions)
  const bankOptions = useMemo(() => {
    if (!fields.bank) return [];
    const optionsFromField = fields.bank.options || [];
    return Array.isArray(optionsFromField)
      ? optionsFromField.map((opt: any) => ({
          label: opt.label,
          value: opt.value,
          ...(opt as any),
        }))
      : [];
  }, [fields.bank?.options]);

  // Get branch options directly from field config (populated by useDynamicOptions)
  const branchOptions = useMemo(() => {
    if (!fields.branch) return [];
    const optionsFromField = fields.branch.options || [];
    return Array.isArray(optionsFromField)
      ? optionsFromField.map((opt: any) => ({
          label: opt.label,
          value: opt.value,
          routingCode: (opt as any).routingCode,
          ...(opt as any),
        }))
      : [];
  }, [fields.branch?.options]);

  // Safety check: Prevent IFSC from being set to bank ID
  useEffect(() => {
    if (
      bankReferenceValue &&
      bankValue &&
      bankReferenceValue === bankValue &&
      setFieldValue
    ) {
      console.warn(
        'IFSC cannot be the same as bank ID. Clearing IFSC.',
        bankReferenceValue
      );
      setFieldValue(referenceFieldName, '');
    }
  }, [bankReferenceValue, bankValue, referenceFieldName, setFieldValue]);

  // Track if we're currently processing a lookup to prevent infinite loops
  const isProcessingLookupRef = useRef(false);

  // Auto-fill bank and branch from IFSC lookup
  useEffect(() => {
    if (
      bankReferenceLookupData &&
      setFieldValue &&
      !isProcessingLookupRef.current
    ) {
      isProcessingLookupRef.current = true;
      const {bank: bankData, branch: branchData} = bankReferenceLookupData;

      // Only set bankId if it's different from current value to prevent loops
      if (bankData?.bankId && bankData.bankId !== bankValue) {
        setFieldValue(finalBankFieldName, bankData.bankId);
      }

      // Only set branchId if it's different from current value to prevent loops
      if (branchData?.branchCode || branchData?.branchId || branchData?.id) {
        const branchId =
          branchData.branchCode || branchData.branchId || branchData.id;
        if (branchId !== branchValue) {
          setFieldValue(finalBranchFieldName, branchId);
        }
      }

      // Don't auto-fill IFSC from routingCode if it would trigger another lookup
      // Only update if the routingCode is significantly different (e.g., different format)
      // and we're not currently in a lookup cycle
      // This prevents infinite loops when the API returns a slightly different format

      // Reset the flag after a short delay to allow state updates to complete
      setTimeout(() => {
        isProcessingLookupRef.current = false;
      }, 100);
    }
  }, [
    bankReferenceLookupData,
    finalBankFieldName,
    finalBranchFieldName,
    referenceFieldName,
    bankReferenceValue,
    bankValue,
    branchValue,
    setFieldValue,
  ]);

  // Auto-fill IFSC from branch routingCode when branch is selected
  useEffect(() => {
    if (
      branchValue &&
      bankValue &&
      !bankReferenceValue &&
      !bankReferenceLookupData &&
      setFieldValue
    ) {
      // Find the selected branch option to get its routingCode
      const selectedBranch = branchOptions.find(
        (opt) => opt.value === branchValue
      );
      if (selectedBranch?.routingCode) {
        setFieldValue(referenceFieldName, selectedBranch.routingCode);
      }
    }
  }, [
    branchValue,
    bankValue,
    bankReferenceValue,
    bankReferenceLookupData,
    branchOptions,
    referenceFieldName,
    setFieldValue,
  ]);

  // Lookup bank/branch from reference code (IFSC, routing code, etc.)
  const lookupBankReference = useCallback(
    async (referenceCode: string) => {
      if (!referenceCode || referenceCode.length < 3) {
        setBankReferenceLookupData(null);
        return;
      }

      setIsLoadingBankReference(true);
      try {
        // Build URL with template variables replaced
        let lookupUrl = finalReferenceCodeLookupApiUrl;
        const urlParams: Record<string, string> = {};

        // Extract query params from fields.reference.request.url if available
        if (fields.reference?.request?.url) {
          const {baseUrl, params} = parseRequestUrl(
            fields.reference.request.url
          );
          lookupUrl = baseUrl;

          // Replace template variables in params
          Object.entries(params).forEach(([key, value]) => {
            if (typeof value === 'string') {
              let replacedValue = value;
              // Replace all template variables
              replacedValue = replacedValue.replace(
                /\{\{countryCode\}\}/g,
                countryCode || ''
              );
              replacedValue = replacedValue.replace(
                /\{\{mtoType\}\}/g,
                mtoType || ''
              );
              replacedValue = replacedValue.replace(
                new RegExp(`\\{\\{${referenceFieldName}\\}\\}`, 'g'),
                referenceCode
              );
              urlParams[key] = replacedValue;
            }
          });
        }

        // Add reference code as query param if not already in URL
        if (!urlParams.id && !urlParams[referenceFieldName.toLowerCase()]) {
          urlParams.id = referenceCode;
        }

        const response = (await API.callAPI(
          'get',
          {url: lookupUrl, type: ''},
          {},
          {},
          urlParams,
          {},
          false,
          {
            refetchOnWindowFocus: false,
            refetchOnMount: false,
            refetchOnReconnect: false,
            retry: false,
            staleTime: 0,
          }
        )) as any;

        if (response?.withError) {
          console.error('Bank reference lookup error:', response.errorCode);
          setBankReferenceLookupData(null);
          return;
        }

        // Parse response based on fields.reference.response structure
        const responseData = response?.body?.data || response?.body || response;
        if (fields.reference?.response) {
          const responseConfig = fields.reference.response;
          const bankData: any = {};
          const branchData: any = {};

          // Extract bank data
          if (responseConfig.bank) {
            const bankIdPath = responseConfig.bank.id || 'bankId';
            const bankNameArPath = responseConfig.bank.name?.ar || 'bankNameAr';
            const bankNameEnPath = responseConfig.bank.name?.en || 'bankNameEn';

            bankData.bankId = getNestedValue(responseData, bankIdPath);
            bankData.bankNameAr = getNestedValue(responseData, bankNameArPath);
            bankData.bankNameEn = getNestedValue(responseData, bankNameEnPath);
          }

          // Extract branch data
          if (responseConfig.branch) {
            const branchIdPath = responseConfig.branch.id || 'branchId';
            const branchNameArPath =
              responseConfig.branch.name?.ar || 'branchNameAr';
            const branchNameEnPath =
              responseConfig.branch.name?.en || 'branchNameEn';

            branchData.branchId = getNestedValue(responseData, branchIdPath);
            branchData.branchCode = getNestedValue(responseData, branchIdPath);
            branchData.branchArabicName = getNestedValue(
              responseData,
              branchNameArPath
            );
            branchData.branchEnglishName = getNestedValue(
              responseData,
              branchNameEnPath
            );
          }

          if (bankData.bankId || branchData.branchId) {
            setBankReferenceLookupData({
              bank: bankData,
              branch: branchData,
            });
          } else {
            setBankReferenceLookupData(null);
          }
        } else {
          // Fallback: try to parse common response structure
          if (responseData?.bank || responseData?.branch) {
            setBankReferenceLookupData({
              bank: responseData.bank || {},
              branch: responseData.branch || {},
            });
          } else {
            setBankReferenceLookupData(null);
          }
        }
      } catch (error) {
        console.error('Error looking up bank reference:', error);
        setBankReferenceLookupData(null);
      } finally {
        setIsLoadingBankReference(false);
      }
    },
    [
      finalReferenceCodeLookupApiUrl,
      fields.reference,
      referenceFieldName,
      countryCode,
      mtoType,
    ]
  );

  // Track last looked up value to prevent redundant lookups
  const lastLookupValueRef = useRef<string>('');

  // Clear lookup data when bank is manually selected (not from lookup)
  // This ensures manual selection method can work properly
  useEffect(() => {
    // If bank is selected but reference code is empty or cleared, it means manual selection
    // Clear lookup data immediately to enable bank/branch fields
    if (bankValue && (!bankReferenceValue || bankReferenceValue.length < 3)) {
      if (bankReferenceLookupData) {
        setBankReferenceLookupData(null);
      }
    }
  }, [bankValue, bankReferenceValue, bankReferenceLookupData]);

  // Trigger lookup when reference code changes
  useEffect(() => {
    // Only lookup if:
    // 1. Value exists and is long enough
    // 2. It's different from the last lookup (prevent redundant calls)
    // 3. We're not currently processing a lookup
    // 4. Bank is not manually selected (if bank is selected manually, don't lookup)
    if (
      bankReferenceValue &&
      bankReferenceValue.length >= 3 &&
      bankReferenceValue !== lastLookupValueRef.current &&
      !isProcessingLookupRef.current &&
      !bankValue // Don't lookup if bank is already manually selected
    ) {
      lastLookupValueRef.current = bankReferenceValue;
      lookupBankReference(bankReferenceValue);
    } else if (!bankReferenceValue || bankReferenceValue.length < 3) {
      // Clear lookup data if value is cleared or too short
      setBankReferenceLookupData(null);
      lastLookupValueRef.current = '';
    }
  }, [bankReferenceValue, bankValue, lookupBankReference]);

  // Determine disabled states based on mutual exclusivity
  // Two methods: Reference code lookup OR manual bank/branch selection
  // Only one method should be active at a time
  
  // Track if bank was manually selected (not from lookup)
  const isBankManuallySelected = useMemo(() => {
    return !!bankValue && !bankReferenceLookupData;
  }, [bankValue, bankReferenceLookupData]);

  // Track if reference code method is active (lookup succeeded)
  const isReferenceCodeMethodActive = useMemo(() => {
    return !!(bankReferenceLookupData && bankReferenceValue);
  }, [bankReferenceLookupData, bankReferenceValue]);

  // Reference code disabled when:
  // 1. Field is explicitly disabled, OR
  // 2. Bank is manually selected (manual method active)
  const isBankReferenceDisabled = useMemo(() => {
    return disabled || isBankManuallySelected;
  }, [disabled, isBankManuallySelected]);

  // Bank disabled when:
  // 1. Field is explicitly disabled, OR
  // 2. Reference code method is active (auto-filled from lookup)
  const isBankDisabled = useMemo(() => {
    return disabled || isReferenceCodeMethodActive;
  }, [disabled, isReferenceCodeMethodActive]);

  // Branch disabled when:
  // 1. Field is explicitly disabled, OR
  // 2. Reference code method is active (auto-filled from lookup), OR
  // 3. Bank is not selected (branch depends on bank)
  const isBranchDisabled = useMemo(() => {
    return disabled || isReferenceCodeMethodActive || !bankValue;
  }, [disabled, isReferenceCodeMethodActive, bankValue]);

  // Get field configurations from new structure
  const bankReferenceFieldConfig = useMemo(
    () =>
      fields.reference || {
        name: referenceFieldName,
        label: {key: 'Bank Reference Code'},
        placeholder: 'Enter bank reference code',
        maxLength: 11,
      },
    [fields.reference, referenceFieldName]
  );

  const bankFieldConfig = useMemo(
    () =>
      fields.bank || {
        name: finalBankFieldName,
        label: {key: 'Bank'},
        placeholder: 'Select bank',
      },
    [fields.bank, finalBankFieldName]
  );

  const branchFieldConfigMemo = useMemo(
    () =>
      fields.branch || {
        name: finalBranchFieldName,
        label: {key: 'Branch'},
        placeholder: 'Select branch',
      },
    [fields.branch, finalBranchFieldName]
  );

  const handleBankReferenceChange = useCallback(
    (value: string) => {
      const upperValue = value.toUpperCase();
      if (setFieldValue) {
        setFieldValue(referenceFieldName, upperValue);
        
        // Clear bank and branch when user starts typing reference code
        // This allows switching from manual selection to reference code method
        if (upperValue && (bankValue || branchValue)) {
          setBankReferenceLookupData(null);
          if (bankValue) {
            setFieldValue(finalBankFieldName, '');
          }
          if (branchValue) {
            setFieldValue(finalBranchFieldName, '');
          }
        }
      }
    },
    [
      referenceFieldName,
      setFieldValue,
      bankValue,
      branchValue,
      finalBankFieldName,
      finalBranchFieldName,
    ]
  );

  const handleBankChange = useCallback(
    (selected: any) => {
      const value = selected?.value || selected;
      if (setFieldValue) {
        // IMPORTANT: Clear lookup data FIRST before setting bank value
        // This ensures disabled state is correct immediately
        if (value && bankReferenceLookupData) {
          setBankReferenceLookupData(null);
        }

        setFieldValue(finalBankFieldName, value);

        // Clear branch when bank changes
        if (value) {
          setFieldValue(finalBranchFieldName, '');
        }

        // Clear reference code when bank is manually selected
        // This ensures reference code method is disabled
        if (value) {
          setFieldValue(referenceFieldName, '');
        }
      }
    },
    [
      finalBankFieldName,
      finalBranchFieldName,
      referenceFieldName,
      setFieldValue,
      bankReferenceLookupData,
    ]
  );

  const handleBranchChange = useCallback(
    (selected: any) => {
      const value = selected?.value || selected;
      if (setFieldValue) {
        setFieldValue(finalBranchFieldName, value);
      }
    },
    [finalBranchFieldName, setFieldValue]
  );

  return {
    // Values
    bankReferenceValue,
    bankValue,
    branchValue,
    // Options
    bankOptions,
    branchOptions,
    // Loading state
    isLoadingBankReference,
    // Disabled states
    isBankReferenceDisabled,
    isBankDisabled,
    isBranchDisabled,
    // Field configs
    bankReferenceFieldConfig,
    bankFieldConfig,
    branchFieldConfig: branchFieldConfigMemo,
    // Handlers
    handleBankReferenceChange,
    handleBankChange,
    handleBranchChange,
  };
}

/**
 * Get nested value from object using dot notation path
 */
function getNestedValue(obj: any, path: string): any {
  if (!obj || !path) return undefined;
  const parts = path.split('.');
  let current = obj;
  for (const part of parts) {
    if (current == null) return undefined;
    current = current[part];
  }
  return current;
}
