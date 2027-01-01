/**
 * Transfer Service
 *
 * Handles transfer-related API operations: supported MTOs, offers, currency mapping,
 * unified beneficiary MTO fields, and reference data (countries, delivery options, currencies, banks).
 */


import {getMTOAPI} from 'src/v2/features/transfers/api';
import type {
  GetSupportedMTOsReqType,
  GetMTOsOffersReqType,
  GetCurrencyMappingReqType,
  GetUnifiedBeneficiaryMtoFieldsReqType,
} from '../../api/MTO.types';
import type {
  IMTOBank,
  ICountry,
  IDeliveryOption,
  ICurrency,
} from '../types';

import api from 'urpay/api'

export class TransferService {
  async getSupportedMTOs(params: GetSupportedMTOsReqType): Promise<any> {
    const mtoAPI = getMTOAPI();
    if (!mtoAPI) {
      throw new Error('MTO API not available');
    }
    return mtoAPI.getSupportedMTOs(params);
  }

  async getMTOsOffers(params: GetMTOsOffersReqType): Promise<any> {
    const mtoAPI = getMTOAPI();
    if (!mtoAPI) {
      throw new Error('MTO API not available');
    }
    return mtoAPI.getMTOsOffers(params);
  }

  async getCurrencyMapping(params: GetCurrencyMappingReqType): Promise<any> {
    const mtoAPI = getMTOAPI();
    if (!mtoAPI) {
      throw new Error('MTO API not available');
    }
    return mtoAPI.getCurrencyMapping(params);
  }

  async getUnifiedBeneficiaryMtoFields(
    params: GetUnifiedBeneficiaryMtoFieldsReqType
  ): Promise<any> {
    const mtoAPI = getMTOAPI();
    if (!mtoAPI) {
      throw new Error('MTO API not available');
    }
    return mtoAPI.getUnifiedBeneficiaryMtoFields(params);
  }

  async getBanks(params: {
    countryISOCode: string;
    mtoType: string;
    includeThirdParty?: boolean;
  }): Promise<IMTOBank[]> {
    if (!api?.API_Calls?.ManageMTO?.getBanksList) {
      throw new Error('API not available');
    }
    const response = await api.API_Calls.ManageMTO.getBanksList({
      countryISOCode: params.countryISOCode,
      mtoType: params.mtoType,
      'include-third-party': params.includeThirdParty ?? false,
    });

    if (response.withError === true) {
      const error = new Error(
        response.errorCode || 'Failed to load banks list'
      );
      (error as any).errorCode = response.errorCode;
      (error as any).response = response;
      (error as any).withError = true;
      throw error;
    }

    const banks = (response?.body?.banks as any[]) || [];
    return banks.map(
      (x: {
        bankCode: string;
        bankId: string;
        bankNameEn?: string;
        bankNameAr?: string;
        [key: string]: unknown;
      }) => ({
        bankCode: x.bankCode,
        bankId: x.bankId,
        bankNameEn: x.bankNameEn,
        bankNameAr: x.bankNameAr,
      })
    );
  }

  async getCountries(): Promise<{countries: ICountry[]; count: number}> {
    if (!api?.API_Calls?.ManageMTO?.getCountryList) {
      throw new Error('API not available');
    }
    const response = await api.API_Calls.ManageMTO.getCountryList();

    if (response.withError === true) {
      const error = new Error(
        response.errorCode || 'Failed to load countries list'
      );
      (error as any).errorCode = response.errorCode;
      (error as any).response = response;
      (error as any).withError = true;
      throw error;
    }

    const countries = (response?.body?.countriesList as any[]) || [];
    const count = response?.body?.count ?? countries.length;

    const mapped = countries
      .map((x: any) => ({
        countryCode: x.countryMappedCode || x.countryCode,
        countryIso3Code: x.countryIso3Code,
        countryName:
          x.countryName ||
          x.countryNameEn ||
          x.countryNameAr ||
          x.countryMappedCode,
        countryNameEn: x.countryNameEn || x.countryName,
        countryNameAr: x.countryNameAr,
        isMostUsed: x.isMostUsed,
      }));

    return {countries: mapped, count};
  }

  async getDeliveryOptions(params: {
    receiverCountry: {countryCode: string};
  }): Promise<IDeliveryOption[]> {
    if (!api?.API_Calls?.ManageMTO?.getDeliveryOptions) {
      throw new Error('API not available');
    }
    const response = await api.API_Calls.ManageMTO.getDeliveryOptions({
      countryCode: params.receiverCountry.countryCode,
    } as any);

    if (response.withError === true) {
      const error = new Error(
        response.errorCode || 'Failed to load delivery options'
      );
      (error as any).errorCode = response.errorCode;
      (error as any).response = response;
      (error as any).withError = true;
      throw error;
    }

    const options = (response?.body as any[]) || [];
    return options.map((x: any) => ({
      value: x.value,
      label: x.label,
    }));
  }

  async getCurrencies(params: {
    receiverCountry: {countryCode: string};
    deliveryOption: string;
  }): Promise<ICurrency[]> {
    if (!api?.API_Calls?.ManageMTO?.getCurrencies) {
      throw new Error('API not available');
    }
    const response = await api.API_Calls.ManageMTO.getCurrencies({
      countryIso3Code: params.receiverCountry.countryCode,
      deliveryOptionCode: params.deliveryOption,
    } as any);

    if (response.withError === true) {
      const error = new Error(
        response.errorCode || 'Failed to load currencies'
      );
      (error as any).errorCode = response.errorCode;
      (error as any).response = response;
      (error as any).withError = true;
      throw error;
    }

    const currencies = (response?.body as any[]) || [];
    return currencies.map((x: any) => ({
      currencyIso3Code: x.currencyIso3Code,
      currencyName: x.label,
    }));
  }

  /**
   * Fetches purpose-of-transfer list for international transfers (country + currency + delivery + MTO).
   * Returns sorted list of { value, displayOrder } for the UI to translate and display.
   */


private normalizePurposeMtoType = (mtoType: string): string => {
  const normalized = String(mtoType || '').trim();
  const upper = normalized.toUpperCase();

  if (upper === 'MONEYGRAM') return 'MoneyGram';
  if (upper === 'TRANSFAST') return 'Transfast';
  if (upper === 'H2H') return 'H2H';
  if (upper === 'RIA') return 'RIA';
  if (upper === 'LOCALBENEFICIARY') return 'LocalBeneficiary';
  if (upper === 'WU' || upper === 'WESTERNUNION' || upper === 'WESTERN_UNION') {
    return 'WesternUnion';
  }

  return normalized;
};

  async getPurposeOfTransferList(params: {
    country: string;
    currency: string;
    deliveryOption: string;
    mtoType: string;
  }): Promise<Array<{value: string; displayOrder?: number}>> {
    if (!api?.API_Calls?.Transfers?.getPurposeOfTransferList) {
      throw new Error('API not available');
    }
    const response = await api.API_Calls.Transfers.getPurposeOfTransferList({
      country: params.country,
      currency: params.currency,
      deliveryOption: params.deliveryOption,
      mtoType: this.normalizePurposeMtoType(params.mtoType),
    });

    if (response.withError === true) {
      const error = new Error(
        response.errorCode || 'Failed to load purpose of transfer list'
      );
      (error as any).errorCode = response.errorCode;
      (error as any).response = response;
      (error as any).withError = true;
      throw error;
    }

    const list = (response?.body ?? []) as Array<{
      value: string;
      displayOrder?: number;
    }>;
    const sorted = [...list].sort(
      (a, b) =>
        (a?.displayOrder ?? Number.MAX_SAFE_INTEGER) -
        (b?.displayOrder ?? Number.MAX_SAFE_INTEGER)
    );
    return sorted;
  }
}
