/**
 * MTO Estimation Utilities (UI Layer)
 *
 * Handles multi-MTO price estimation and MTO list processing.
 * Moved from EstimationCoordinator to UI layer (utils).
 *
 * This handles:
 * - Multi-MTO price estimation
 * - MTO filtering and processing
 * - Rewards eligibility checks
 */

import {
  MTO,
} from 'src/v2/features/transfers/business/types';
import {mtoFactory} from 'src/v2/features/transfers/business/factories';
import {IRewardsEligibilityParams} from 'src/v2/features/transfers/business/services/mto/base/MTOBaseService';

interface IEstimateMultiRequest {
  mtos: string[];
  providers: string[];
  receiveCountry: string;
  deliveryOption: string;
  receiveCurrency: string;
  sendAmount?: number;
  receiveAmount?: number;
  promoCode?: string;
  transactionRequestType?: string;
  walletNumber?: string;
  sourceWalletNumber?: string;
  beneficiaryId?: string;
}

interface IMTOEstimate {
  mto: MTO;
  status: 'success' | 'failed';
  data?: any;
  error?: string;
}

interface IMTOApiData {
  mto?: string;
  MTO?: string;
  MTOName?: string;
  exchangeRate?: string | number;
  rate?: string | number;
  MTOFees?: number;
  fee?: number;
  vat?: number;
  tags?: any;
  iconName?: string;
  mainMetadata?: any;
  serviceDetails?: any;
  receiveAmount?: number;
  sendAmount?: number;
  receiveAmountIncludeFeesAndVat?: number;
  sendAmountIncludeFeesAndVat?: number;
  [key: string]: any;
}

interface IMTOMeta {
  sendAmount?: number;
  sendAmountIncludeFeesAndVat?: number;
  receiveAmount?: number;
  receiveAmountIncludeFeesAndVat?: number;
  exchangeRate?: string | number;
  fee?: number;
  vat?: number;
  moreInfoNeeded?: boolean;
  deliveryOption?: string;
  foreignCurrency?: string;
  cashbackEligible?: boolean;
}

interface IMTOObject {
  id: string;
  name: string;
  meta: IMTOMeta & Record<string, any>;
}

/**
 * Estimate price for multiple MTOs concurrently
 * UI layer orchestration - calls adapters directly
 */
export async function estimateMulti(
  params: IEstimateMultiRequest
): Promise<IMTOEstimate[]> {
  const mtoIds = params.mtos || params.providers || [];
  const promises = mtoIds.map(async (mtoId) => {
    const mtoIdStr = String(mtoId);
    let mto: MTO | null = null;

    try {
      mto = mtoFactory.mapMtoConstantToEnum(mtoIdStr);
    } catch {
      return {
        mto: mtoIdStr as MTO,
        status: 'failed' as const,
        error: 'Invalid MTO',
      };
    }

    try {
      const adapter = mtoFactory.getAdapter(mtoIdStr);
      const data = await adapter.estimatePrice({
        receiveCountry: params.receiveCountry,
        deliveryOption: params.deliveryOption,
        receiveCurrency: params.receiveCurrency,
        sendAmount: params.sendAmount,
        receiveAmount: params.receiveAmount,
        promoCode: params.promoCode,
        transactionRequestType: params.transactionRequestType,
        walletNumber: params.walletNumber,
        beneficiaryId: params.beneficiaryId,
        sourceWalletNumber: params.sourceWalletNumber,
      });

      return {
        mto,
        status: 'success' as const,
        data,
      };
    } catch (error: unknown) {
      const errorMessage =
        error instanceof Error ? error.message : 'Price estimation failed';
      return {
        mto: mto || (mtoIdStr as MTO),
        status: 'failed' as const,
        error: errorMessage,
      };
    }
  });

  return Promise.all(promises);
}

/**
 * Check if an MTO is supported for the given country, currency, and delivery option
 * UI layer utility - calls adapter directly
 */
export function isMtoSupported(
  mtoId: string,
  countryCode: string,
  receiverCurrency: string,
  deliveryOption?: string
): boolean {
  if (!countryCode || !receiverCurrency) {
    return false;
  }

  // Ensure countryCode is a string
  if (typeof countryCode !== 'string') {
    console.warn('isMtoSupported: countryCode is not a string', {
      mtoId,
      countryCode,
      countryCodeType: typeof countryCode,
    });
    return false;
  }

  try {
    const adapter = mtoFactory.getAdapter(mtoId);
    return adapter.isSupported();
  } catch (error) {
    // If adapter cannot be created, MTO is not supported
    return false;
  }
}

/**
 * Filter MTO list based on country, currency, and delivery option
 * UI layer utility - filters using adapter isSupported checks
 */
export function filterMtoList<T extends {mto?: string} | string>(
  list: T[] | undefined,
  countryCode: string,
  receiverCurrency: string,
  deliveryOption?: string
): T[] {
  if (!list) {
    return [];
  }

  return list.filter((mto) => {
    const mtoId = typeof mto === 'string' ? mto : mto.mto;
    return isMtoSupported(
      mtoId || '',
      countryCode,
      receiverCurrency,
      deliveryOption
    );
  });
}

/**
 * Map MTO data to MTO object format
 * UI layer utility - transforms API data to UI format
 */
export function mapMtoData(mto: IMTOApiData): IMTOObject {
  // Use stable MTO code fields for adapter routing; display name can be localized.
  const rawMtoCode = mto.MTO || mto.mto || mto.MTOName || '';
  const name = mto.MTOName || mto.MTO || mto.mto || '';
  const id = mtoFactory.normalizeMtoId(rawMtoCode);

  return {
    id,
    name,
    meta: {
      ...mto,
      exchangeRate: mto.exchangeRate ?? mto.rate,
      fee: mto.MTOFees ?? mto.fee,
      vat: mto.vat,
      tags: mto.tags,
      iconName: mto.iconName,
      mainMetadata: mto.mainMetadata || mto.serviceDetails?.mainMetadata,
      receiveAmount: mto.receiveAmount as number | undefined,
      sendAmount: mto.sendAmount as number | undefined,
      receiveAmountIncludeFeesAndVat: mto.receiveAmountIncludeFeesAndVat as
        | number
        | undefined,
      sendAmountIncludeFeesAndVat: mto.sendAmountIncludeFeesAndVat as
        | number
        | undefined,
    },
  };
}

/**
 * Process and filter MTOs list
 * UI layer utility - filters and maps MTOs
 */
export function processMTOs(
  mtos: IMTOApiData[],
  countryCode: string,
  receiverCurrency: string,
  deliveryOption?: string
): IMTOObject[] {
  if (!mtos || mtos.length === 0) {
    return [];
  }

  // Safety check: ensure countryCode and receiverCurrency are valid
  if (!countryCode || !receiverCurrency) {
    console.warn('processMTOs: missing required parameters', {
      countryCode,
      receiverCurrency,
      deliveryOption,
    });
    return [];
  }

  // Filter MTOs based on country, currency, and delivery option
  const filteredMtos = filterMtoList(
    mtos,
    countryCode,
    receiverCurrency,
    deliveryOption
  );

  // Map filtered MTOs to MTO objects
  return filteredMtos.map((mto) => mapMtoData(mto));
}

/**
 * Estimate prices for a set of MTO IDs
 * Includes rewards eligibility check
 * UI layer orchestration - coordinates adapter calls
 */
export async function estimateMTOsWithDetails(params: {
  mtoIds: string[];
  receiverCountry: {countryCode: string};
  receiverCurrency: {currencyIso3Code: string};
  deliveryOption?: string;
  amount: number;
  fromSAR: boolean;
  walletNumber?: string;
  beneficiaryId?: string;
  promoCode?: string;
  transactionRequestType?: string;
}): Promise<Array<{mtoId: string; meta?: IMTOMeta; error?: string}>> {
  const {mtoIds} = params;
  if (!mtoIds || mtoIds.length === 0) {
    return [];
  }

  // Extract values from params (passed from hooks/context)
  const deliveryOption = params.deliveryOption || '';
  const receiveCountry = params.receiverCountry?.countryCode || '';
  const receiveCurrency = params.receiverCurrency?.currencyIso3Code || '';

  const estimateRequest: IEstimateMultiRequest = {
    mtos: mtoIds,
    providers: mtoIds,
    receiveCountry,
    deliveryOption,
    receiveCurrency,
    sendAmount: params.fromSAR ? params.amount : undefined,
    receiveAmount: params.fromSAR ? undefined : params.amount,
    promoCode: params.promoCode,
    transactionRequestType: params.transactionRequestType,
    walletNumber: params.walletNumber,
    beneficiaryId: params.beneficiaryId,
  };

  const estimates = await estimateMulti(estimateRequest);

  return Promise.all(
    estimates.map(async (estimate) => {
      const mtoId = mtoFactory.normalizeMtoId(estimate.mto);

      if (estimate.status === 'success' && estimate.data) {
        let cashbackEligible = false;
        try {
          const adapter = mtoFactory.getAdapter(mtoId);
          // Match legacy: use sendAmount (base amount without fees), not sendAmountIncludeFeesAndVat
          // Legacy code uses resultData.sendAmt (base amount) for rewards eligibility
          const transactionAmount =
            estimate.data.sendAmount ??
            estimate.data.sendAmountIncludeFeesAndVat ??
            params.amount;
          // Only check eligibility if we have a valid transaction amount
          if (transactionAmount && transactionAmount > 0) {
            // Use extracted receiveCountry value (already extracted from either source)
            cashbackEligible = await adapter.checkRewardsEligibility({
              deliveryOption,
              countryCode: receiveCountry || '',
              mto: mtoId,
              transactionAmount,
            });
          }
        } catch {
          cashbackEligible = false;
        }

        return {
          mtoId,
          meta: {
            sendAmount: estimate.data.sendAmount || 0,
            sendAmountIncludeFeesAndVat:
              estimate.data.sendAmountIncludeFeesAndVat || 0,
            receiveAmount: estimate.data.receiveAmount || 0,
            receiveAmountIncludeFeesAndVat:
              estimate.data.receiveAmountIncludeFeesAndVat || 0,
            exchangeRate: String(estimate.data.exchangeRate || ''),
            fee: estimate.data.fee || 0,
            vat: estimate.data.vat || 0,
            moreInfoNeeded: estimate.data.moreInfoNeeded,
            deliveryOption: estimate.data.deliveryOption || deliveryOption,
            foreignCurrency: estimate.data.foreignCurrency,
            cashbackEligible,
          },
        };
      } else {
        return {
          mtoId,
          error: estimate.error || 'Price estimation failed',
        };
      }
    })
  );
}
