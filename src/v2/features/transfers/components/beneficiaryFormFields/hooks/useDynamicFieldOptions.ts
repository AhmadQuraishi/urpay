/**
 * Hook to fetch dynamic options for beneficiary fields with URL
 * Supports both: (1) fetch all at once (options), (2) paginated fetch (fetchData)
 */

import {useState, useEffect, useCallback, useMemo} from 'react';
import API from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions';
import {useDispatch} from 'react-redux';
import type {DropdownOption, UseDynamicFieldOptionsProps} from '../types';
import {checkFieldDependencies} from '../utils/checkFieldDependencies';
import {
  resolveUrlPlaceholders,
  parseParameters,
} from '../utils/requestUrlResolver';
import {DEFAULT_PAGE_LIMIT, PARAMETERS_WITH_DEFAULTS} from '../constants';
import {Util} from 'urpay/utils';
import _ from 'lodash';
import languageUtil from 'urpay/utils/languageUtil';
import type {
  ListViewRequest,
  ListViewResponse,
} from 'src/v2/components/organisms/screenListView';

export function useDynamicFieldOptions({
  field,
  formValues,
  countryCode,
  currencyCode,
  deliveryOption,
  mtoType,
  usePagination = false,
}: UseDynamicFieldOptionsProps) {
  const dispatch = useDispatch();
  const [options, setOptions] = useState<DropdownOption[]>([]);
  const [loading, setLoading] = useState(false);

  const context = useMemo(
    () => ({
      countryCode,
      currencyCode,
      deliveryOption,
      mtoType,
      COUNTRY: countryCode,
      CURRENCY: currencyCode,
      MTO: mtoType,
    }),
    [countryCode, currencyCode, deliveryOption, mtoType]
  );

  const parseResponse = (url: string, response: object) => {
    const normalizedUrl = String(url || '').split('?')[0];
    // Read from Firebase: internationTransferConfig.lookupResponseMapping
    const responsesLookup: Record<string, any> =
      Util.RemoteConfig.getLookupResponseMapping();

    const responseLookup = responsesLookup[normalizedUrl];

    if (responseLookup) {
      const count = _.get(response, responseLookup.count, 0);
      const data = _.get(response, responseLookup.data, []);
      const unifyData = data.map((value: any) => {
        let code = _.get(value, responseLookup.code);
        if (
          normalizedUrl === 'v1/international-transfers/banks' &&
          (!code || code === 'OTHER')
        ) {
          // H2H bank payload can return a generic bankId ("OTHER") for all rows.
          // Fall back to bankCode/id to keep dropdown option values unique.
          code = value?.bankCode || value?.id || value?.bankId;
        }
        const ar = _.get(value, responseLookup.nameAr);
        const en = _.get(value, responseLookup.nameEn);
        return {code, name: {ar, en}, value};
      });
      return {count, data: unifyData};
    }
    return null;
  };

  /**
   * Shared fetch logic for both fetchOptions and fetchData.
   * Uses parseParameters (baseParams) as dependency - it already returns limit/maximumRecords/offset
   * based on field.parameters.required. Only overrides with paramsOverride when paginating.
   */
  const fetchFromApi = useCallback(
    async (paramsOverride?: Record<string, any>) => {
      const currentFormValues = {...formValues};
      const currentContext = {...context};

      const baseParams = field.parameters
        ? parseParameters(field.parameters, currentFormValues, currentContext)
        : {};

      const paginationKeys = Object.keys(baseParams).filter(
        (k) => k in PARAMETERS_WITH_DEFAULTS
      );
      const params = paramsOverride
        ? {
            ...baseParams,
            ...(paginationKeys.includes(PARAMETERS_WITH_DEFAULTS.offset) && {
              [PARAMETERS_WITH_DEFAULTS.offset]: paramsOverride.offset ?? 0,
            }),
            ...(paginationKeys.includes(PARAMETERS_WITH_DEFAULTS.limit) && {
              [PARAMETERS_WITH_DEFAULTS.limit]: DEFAULT_PAGE_LIMIT,
            }),
            ...(paginationKeys.includes(
              PARAMETERS_WITH_DEFAULTS.maximumRecords
            ) && {
              [PARAMETERS_WITH_DEFAULTS.maximumRecords]: DEFAULT_PAGE_LIMIT,
            }),
          }
        : {...baseParams};

      const resolvedUrl = resolveUrlPlaceholders(
        field.url!,
        currentFormValues,
        currentContext
      );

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

      const unifyResponse = parseResponse(resolvedUrl, response);
      if (response?.withError || !response?.body) {
        throw new Error(response?.errorCode || 'Failed to fetch options');
      }

      const rawData = unifyResponse?.data ?? [];
      const count = unifyResponse?.count ?? rawData.length;

      const data = rawData.map((ele: any) => ({
        value: ele.code,
        metaData: ele.value,
        label: languageUtil.translate(ele.name),
      }));

      return {
        data,
        count,
        pageSize: DEFAULT_PAGE_LIMIT,
        paginationKeys,
      };
    },
    [field, formValues, context]
  );

  const fetchOptions = useCallback(async () => {
    const hasEnumeratedValues =
      field.enumeratedValues &&
      Array.isArray(field.enumeratedValues) &&
      field.enumeratedValues.length > 0;

    if (hasEnumeratedValues || !field.url) return;
    if (!checkFieldDependencies({field, formValues, context})) return;

    setLoading(true);
    try {
      const {data} = await fetchFromApi();

      setOptions(data);
    } catch (e: any) {
      console.error('[useDynamicFieldOptions] Error fetching options:', e);
      dispatch(
        SetToast(
          API.getErrorMessage(e?.errorCode || 'UNKNOWN_ERROR', e),
          'danger'
        )
      );
      setOptions([]);
    } finally {
      setLoading(false);
    }
  }, [field, formValues, context, fetchFromApi, dispatch]);

  useEffect(() => {
    const hasEnumeratedValues =
      field.enumeratedValues &&
      Array.isArray(field.enumeratedValues) &&
      field.enumeratedValues.length > 0;

    if (usePagination) {
      setOptions([]);
      setLoading(false);
    } else if (field.dataType === 'LIST' && field.url && !hasEnumeratedValues) {
      fetchOptions();
    } else {
      setOptions([]);
      setLoading(false);
    }
  }, [
    fetchOptions,
    field.enumeratedValues,
    field.dataType,
    field.url,
    usePagination,
  ]);

  /**
   * Paginated fetch for dropdown. Use with DropDownListField fetchData prop.
   * Sends offset, limit, maximumRecords to API. Returns pagination: null when no more data.
   */
  const fetchData = useCallback(
    async (
      request?: ListViewRequest
    ): Promise<ListViewResponse<DropdownOption>> => {
      const hasEnumeratedValues =
        field.enumeratedValues &&
        Array.isArray(field.enumeratedValues) &&
        field.enumeratedValues.length > 0;

      if (hasEnumeratedValues || !field.url) {
        return {data: [], pagination: null};
      }

      if (!checkFieldDependencies({field, formValues, context})) {
        return {data: [], pagination: null};
      }

      const prevPagination = request?.pagination;
      const offset = prevPagination?.offset ?? 0;
      const paramsOverride = {offset};

      try {
        const {
          data: optionsData,
          count: total,
          pageSize,
          paginationKeys,
        } = await fetchFromApi(paramsOverride);

        const nextOffset = offset + optionsData.length;
        const hasMore =
          paginationKeys.length > 0 &&
          nextOffset < total &&
          optionsData.length === pageSize;

        const pagination = hasMore
          ? (() => {
              const next: Record<string, any> = {
                [PARAMETERS_WITH_DEFAULTS.offset]: nextOffset,
                total,
              };
              if (paginationKeys.includes(PARAMETERS_WITH_DEFAULTS.limit))
                next[PARAMETERS_WITH_DEFAULTS.limit] = pageSize;
              if (
                paginationKeys.includes(PARAMETERS_WITH_DEFAULTS.maximumRecords)
              )
                next[PARAMETERS_WITH_DEFAULTS.maximumRecords] = pageSize;
              return next;
            })()
          : null;

        return {data: optionsData, pagination};
      } catch (e: any) {
        console.error('[useDynamicFieldOptions] Error fetching options:', e);
        dispatch(
          SetToast(
            API.getErrorMessage(e?.errorCode || 'UNKNOWN_ERROR', e),
            'danger'
          )
        );
        return {data: [], pagination: null};
      }
    },
    [field, formValues, context, fetchFromApi, dispatch]
  );

  return {options, loading, refetch: fetchOptions, fetchData};
}
