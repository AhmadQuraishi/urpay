/**
 * Hook for fetching and managing MTO list
 * Handles fetching MTOs from API or route params and managing their state
 */
import {useEffect, useState, useCallback, useRef} from 'react';
import {useRoute} from '@react-navigation/native';
import {useDispatch} from 'react-redux';
import {mapMtoToMTO} from '../utils/mtoUtils';
import {useInternationalTransferContext} from '../context/useInternationalTransferContext';
import {getMTOs} from '../utils/mtoData';
import {MTO_STATUS} from '../constants';
import {handleApiError} from '../utils/errorHandler';
import API from 'urpay/api';
import {processMTOs} from '../utils/mtoEstimation';
import {useAvailableMTOs} from '../../../hooks/useAvailableMTOs';

export interface IMTO {
  id: string;
  name: string;
  status?: string;
  meta?: any;
}

export interface IUseMTOsReturn {
  mtos: IMTO[];
  setMTOs: React.Dispatch<React.SetStateAction<IMTO[]>>;
  mergeMeta: (
    id: string,
    metaPatch: any,
    status?: string
  ) => void;
}

/**
 * Hook for fetching and managing MTO list
 *
 * @param params - Parameters for fetching MTOs
 * @returns MTOs list with state management helpers
 */
export const useMTOs = (): IUseMTOsReturn => {
  const dispatch = useDispatch();
  const route = useRoute();
  const [mtos, setMTOs] = useState<IMTO[]>([]);
  // Get context to check current screen and validation status
  const context = useInternationalTransferContext();
  const beneficiaryDetails = context?.states?.beneficiaryDetails;
  const deliveryOption = context?.states?.deliveryOption;
  const receiverCountry = context?.states?.receiverCountry;
  const receiverCurrency = context?.states?.receiverCurrency;

  // Track last fetched values to prevent unnecessary refetches
  const lastFetchedRef = useRef<{
    countryCode?: string;
    currencyCode?: string;
    deliveryOption?: string;
  }>({});

  // Extract countryCode and currencyCode from consolidated fields
  const countryCode = receiverCountry?.countryCode;
  const currencyCode = receiverCurrency?.currencyIso3Code;

  // Determine H2H bank code (if any) from beneficiary details
  const bankCode = beneficiaryDetails?.hostToHost?.bank?.bankCode;


  //  move
  // Merge helper for updating MTO meta and status
  const mergeMeta = useCallback(
    (id: string, metaPatch: any, status?: string) => {
      setMTOs((prev) =>
        (prev || []).map((mto: IMTO) =>
          mto.id === id
            ? {
                ...mto,
                status: status ?? mto.status ?? MTO_STATUS.LOADING,
                meta: {
                  ...(mto.meta || {}),
                  ...metaPatch,
                },
              }
            : mto
        )
      );
    },
    []
  );

  // Fetch MTOs list
  // Only refetch when fields that affect MTO availability change:
  // - countryCode: Different countries have different MTOs
  // - receiverCurrency: Different currencies have different MTOs
  // - deliveryOption: Different delivery options have different MTOs
  // - bankCode (for H2H): Bank selection affects H2H availability
  // We do NOT refetch when only beneficiaryId changes
  const fetchMTOs = useCallback(async () => {
    // Check if we have required fields (either from beneficiaryDetails or estimator fields)
    if (!countryCode || !currencyCode || !deliveryOption) {
      return;
    }
    try {
      const routeParams = route.params as
        | {mtos?: {mtos?: string[]; mtosMetadata?: Record<string, unknown>}}
        | undefined;
      const routeMtos = routeParams?.mtos;
      let mtosApiData: any[] = [];

      if (routeMtos) {
        // Use pre-fetched MTOs (e.g., from route params)
        mtosApiData = await getMTOs({
          countryCode: String(countryCode),
          currencyCode: String(currencyCode),
          deliveryOption,
          bankCode,
          preFetchedMtos: routeMtos,
        });
      } else {
        // Fetch raw MTOs from API
        mtosApiData = await getMTOs({
          countryCode: String(countryCode),
          currencyCode: String(currencyCode),
          deliveryOption,
          bankCode,
        });
      }

      // Safety check - ensure valid countryCode and currencyCode before processing
      if (!countryCode || !currencyCode) {
        console.warn('useMTOs: missing required parameters', {
          countryCode,
          currencyCode,
          deliveryOption,
        });
        setMTOs([]);
        return;
      }

      // Process and filter MTOs based on country, currency, and delivery option
      const mtosData = processMTOs(
        mtosApiData as any[],
        String(countryCode),
        String(currencyCode),
        deliveryOption
      );

      // Map to UI format (add UI-specific fields like iconPath and status)
      const mapped: IMTO[] = mtosData.map((mto) => {
        // Use mapMtoToMTO to add UI-specific fields (iconPath, status)
        const uiMTO = mapMtoToMTO({
          ...mto.meta,
          mto: mto.id,
          MTO: mto.id,
          MTOName: mto.name,
        });
        return {
          id: mto.id,
          name: mto.name,
          status: uiMTO.status,
          meta: {
            ...(mto.meta || {}),
            ...(uiMTO.meta || {}),
          } as any,
        };
      });

      setMTOs(mapped);

      // Ensure all MTOs start in LOADING state
      mapped.forEach((mto) => {
        if (mto.status === MTO_STATUS.FAILED) {
          mergeMeta(mto.id, {}, MTO_STATUS.LOADING);
        }
      });
    } catch (e: unknown) {

      const errorCode = (e as any)?.errorCode;
      if (
        errorCode === API.CONSTANTS.ERRORS.COUNTRY_NOT_AVAILABLE ||
        errorCode === API.CONSTANTS.ERRORS.SERVICE_NOT_AVAILABLE_1 ||
        errorCode === API.CONSTANTS.ERRORS.SERVICE_NOT_AVAILABLE_2
      ) {
        context?.setValues?.({mtoBlockErrorCode: errorCode});
      } else {
        handleApiError(dispatch, e);
      }
    }
  }, [
    route.params,
    countryCode,
    currencyCode,
    deliveryOption,
    beneficiaryDetails,
    bankCode,
    mergeMeta,
    dispatch,
  ]);

  // Fetch MTOs when dependencies change
  // Skip refetching if we're past the TRANSFER_FEE screen (validation already completed)
  useEffect(() => {
    // Check if key values have actually changed to prevent unnecessary refetches
    const hasKeyValuesChanged =
      lastFetchedRef.current.countryCode !== countryCode ||
      lastFetchedRef.current.currencyCode !== currencyCode ||
      lastFetchedRef.current.deliveryOption !== deliveryOption;

    if (!hasKeyValuesChanged) {
      return;
    }

    // Update last fetched values
    lastFetchedRef.current = {
      countryCode,
      currencyCode,
      deliveryOption,
    };

    fetchMTOs();
  }, [
    // Remove fetchMTOs from dependencies - use ref instead
    countryCode,
    currencyCode,
    deliveryOption,
  ]);

  // Restrict the list to the MTOs this beneficiary is actually registered
  // with. Derived rather than applied at fetch time so that switching to a
  // beneficiary with the same country/currency/deliveryOption - which does
  // not trigger a refetch - still re-filters correctly.
  const availableMTOs = useAvailableMTOs(mtos, beneficiaryDetails, deliveryOption);

  return {
    mtos: availableMTOs,
    setMTOs,
    mergeMeta,
  };
};
