/**
 * MTO Data Utilities (UI Layer)
 *
 * Handles fetching and processing MTO data from API.
 * Moved from MTOFactory.getMTOs() to UI layer (utils).
 */

import {IMTOApiData} from 'src/v2/features/transfers/business/types';
import {transferService} from 'src/v2/features/transfers/business';
import {mapMTOMetadata} from 'src/v2/features/transfers/business/utils/mtoMapper';
import {
  getTransferJourneyConstant,
  TransferJourney,
} from 'src/v2/features/transfers/business/constants';

/**
 * Fetch and map raw MTOs from API (no beneficiary-dependent filtering)
 *
 * This method is used by useMTOs hook for fetching the initial MTO list.
 * Hooks are responsible for applying beneficiary-specific filtering and mapping.
 */
export async function getMTOs(params: {
  countryCode: string;
  currencyCode: string;
  deliveryOption?: string;
  bankCode?: string;
  preFetchedMtos?: {
    mtos?: string[];
    mtosMetadata?: Record<string, unknown>;
  };
}): Promise<IMTOApiData[]> {
  const {countryCode, currencyCode, deliveryOption, bankCode, preFetchedMtos} =
    params;

  // Ensure both countryCode and currencyCode are non-empty strings
  if (
    !countryCode ||
    !currencyCode ||
    countryCode.trim() === '' ||
    currencyCode.trim() === ''
  ) {
    return [] as IMTOApiData[];
  }

  let mtos: IMTOApiData[] = [];

  if (preFetchedMtos) {
    // Use pre-fetched MTOs (e.g., from route params)
    const mapped = mapMTOMetadata(
      preFetchedMtos.mtos || [],
      preFetchedMtos.mtosMetadata as
        | Record<
            string,
            Array<{
              key: string;
              valueEn?: string;
              valueAr?: string;
              isMain?: boolean;
            }>
          >
        | undefined
    );
    mtos = mapped as unknown as IMTOApiData[];
  } else {
    // Fetch MTOs from API (flat params + unwrap body at call site)
    const requestParams: any = {
      countryCode: countryCode || '',
      currency: currencyCode || '',
      deliveryOption: deliveryOption || '',
      journeyType: getTransferJourneyConstant(TransferJourney.TRANSFER),
    };
    if (bankCode) requestParams.bankCode = bankCode;

    const response = await transferService.getSupportedMTOs(requestParams);
    if (response?.withError) {
      const error = new Error(
        response.errorCode || 'Failed to get supported MTOs'
      );
      (error as any).errorCode = response.errorCode;
      (error as any).response = response;
      (error as any).withError = true;
      throw error;
    }
    const body = response?.body ?? response;

    // Transform API response using local mapping function
    const mapped = mapMTOMetadata(body.mtos || [], body.mtosMetadata);
    mtos = mapped as unknown as IMTOApiData[];
  }

  // Return raw MTO API data; hooks will handle beneficiary-specific filtering
  return mtos;
}
