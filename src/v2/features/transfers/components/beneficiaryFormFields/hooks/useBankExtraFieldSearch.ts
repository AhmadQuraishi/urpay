import {useCallback, useEffect, useMemo, useRef} from 'react';
import {useFormikContext} from 'formik';
import API from 'urpay/api';
import {useDispatch} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import type {BeneficiaryField} from '../types';
import {
  resolveUrlPlaceholders,
  parseParameters,
} from '../utils/requestUrlResolver';
import {useBankExtraContext} from '../BankExtraContext';
import {BANK_FIELD_KEYWORDS} from '../constants';
import _ from 'lodash';

interface UseBankExtraFieldSearchOptions {
  field: BeneficiaryField;
  countryCode?: string;
  currencyCode?: string;
  deliveryOption?: string;
  setIsIFSCActive: (active: boolean) => void;
  setIsIfscBankLookupLoading: (loading: boolean) => void;
}

export function useBankExtraFieldSearch({
  field,
  countryCode,
  currencyCode,
  deliveryOption,
  setIsIFSCActive,
  setIsIfscBankLookupLoading,
}: UseBankExtraFieldSearchOptions) {
  const formik = useFormikContext<Record<string, any>>();
  const dispatch = useDispatch();
  const lastValueRef = useRef<string | undefined>();
  const searchFnRef = useRef<(() => Promise<void>) | null>(null);
  const {setExtraDataForField} = useBankExtraContext();

  const searchFn = useCallback(async () => {
    if (!field.url || !field.parameters) return;

    const formValues = formik.values || {};
    const raw = formValues[field.fieldName];
    const trimmed =
      typeof raw === 'string'
        ? raw.trim()
        : raw == null || raw === ''
          ? ''
          : String(raw).trim();

    if (!trimmed) {
      lastValueRef.current = undefined;
      return;
    }

    if (trimmed === lastValueRef.current) {
      return;
    }
    lastValueRef.current = trimmed;

    const context = {
      countryCode,
      currencyCode,
      deliveryOption,
      mtoType: field.mtoKey || '',
      COUNTRY: countryCode,
      CURRENCY: currencyCode,
      MTO: field.mtoKey || '',
    };

    const params = parseParameters(field.parameters, formValues, context);
    const resolvedUrl = resolveUrlPlaceholders(field.url, formValues, context);

    setIsIfscBankLookupLoading(true);
    try {
      const response: any = await API.callAPI(
        'get',
        {
          url: resolvedUrl,
          type: API.CONSTANTS?.API_URL_TYPES?.WALLET,
        },
        {},
        {Accept: 'application/json'},
        params,
        {},
        false,
        {
          refetchOnWindowFocus: false,
          refetchOnMount: false,
          refetchOnReconnect: false,
          retry: false,
          staleTime: 0,
        }
      );
      const body = response?.body ?? {};

      // Save full response body under searchable field name (e.g. IFSC)
      setExtraDataForField(field.fieldName, body);

      // Best-effort mapping from IFSC response -> bank dropdowns
      // Only fill fields that exist in the response.
      if (body.bank) {
        const bankValue = body.bank.bankId || body.bank.bankCode;
        const bankLabel =
          body.bank.bankNameEn || body.bank.bankCode || bankValue;
        if (bankValue) {
          // Store option object in context (used by DropDownListField) and keep only value in form
          setExtraDataForField(BANK_FIELD_KEYWORDS.bankId, {
            value: String(bankValue),
            label: bankLabel,
          });
          formik.setFieldValue(
            BANK_FIELD_KEYWORDS.bankId,
            String(bankValue),
            false
          );
        }
      }

      if (body.branch) {
        const branchValue = body.branch.branchCode;
        const branchLabel =
          body.branch.branchEnglishName ||
          body.branch.branchCode ||
          branchValue;
        if (branchValue) {
          setExtraDataForField(BANK_FIELD_KEYWORDS.branchCode, {
            value: String(branchValue),
            label: branchLabel,
          });
          formik.setFieldValue(
            BANK_FIELD_KEYWORDS.branchCode,
            String(branchValue),
            false
          );
        }
      }

      if (body.district) {
        const districtLabel = body.district.districtEnglishName;
        const districtValue = body.district.districtCode || districtLabel;
        if (districtValue) {
          setExtraDataForField(BANK_FIELD_KEYWORDS.districtCode, {
            value: String(districtValue),
            label: districtLabel || districtValue,
          });
          formik.setFieldValue(
            BANK_FIELD_KEYWORDS.districtCode,
            String(districtValue),
            false
          );
        }
      }

      setIsIFSCActive(true);
    } catch (e: any) {
      console.error(
        '[useBankExtraFieldSearch] Error fetching bank extra data:',
        e
      );
      // Clear extra data on failure for this field
      setExtraDataForField(field.fieldName, undefined);

      dispatch(
        SetToast(
          API.getErrorMessage(e?.errorCode || 'UNKNOWN_ERROR', e),
          'danger'
        )
      );
    } finally {
      setIsIfscBankLookupLoading(false);
    }
  }, [
    field,
    formik.values,
    countryCode,
    currencyCode,
    deliveryOption,
    dispatch,
    setExtraDataForField,
    setIsIFSCActive,
    setIsIfscBankLookupLoading,
  ]);

  // keep latest searchFn in a ref so debounce isn't recreated on every value change
  useEffect(() => {
    searchFnRef.current = () => searchFn();
  }, [searchFn]);

  const debouncedSearch = useMemo(
    () =>
      _.debounce(() => {
        if (searchFnRef.current) {
          searchFnRef.current();
        }
      }, 1000),
    []
  );

  useEffect(() => {
    return () => {
      debouncedSearch.cancel();
    };
  }, [debouncedSearch]);

  const triggerSearch = useCallback(() => {
    debouncedSearch();
  }, [debouncedSearch]);

  const cancelSearch = useCallback(() => {
    debouncedSearch.cancel();
  }, [debouncedSearch]);

  return {triggerSearch, cancelSearch};
}
