import API from 'src/api';
import ESimAPIClass from './esim';
import type {
  GetESimCountryListReqType,
  GetESimCountryListResType,
  GetESimNetworksListReqType,
  GetESimNetworksListResType,
  GetOrderedESimReqType,
  GetOrderedESimResType,
  GetPackagesConsumptionReqType,
  GetPackagesConsumptionResType,
  GetESimRegionsListReqType,
  GetESimRegionsListResType,
  GetESimPackagesListReqType,
  GetESimPackagesListResType,
  GetESimAddOnsPackagesListReqType,
  GetESimAddOnsPackagesListResType,
  ValidateESimReqType,
  ValidateESimResType,
  ValidateESimAddOnsReqType,
  ValidateESimAddOnsResType,
  ExecuteESimReqType,
  ExecuteESimResType,
  ExecuteESimAddOnsReqType,
  ExecuteESimAddOnsResType,
} from '../types';

// Instantiate the local ESimAPI class
// We need to pass the validation function, callAPI, and CONSTANTS from the main API instance
const localESimAPI = new ESimAPIClass(
  API.validateResponse.bind(API),
  API.callAPI.bind(API) as any,
  API.CONSTANTS as any
);

/**
 * Response wrapper type for API calls
 */
type APIResponse<T> = Promise<{
  body: T;
  withError: boolean;
  errorCode?: string;
}>;

/**
 * Get E-Sim transactions list
 * Used to fetch existing orders
 */
export const getTransactionsList = async (params: {
  limit: number;
  offset: number;
  transactionRequestType: any;
}): Promise<any> => {
  try {
    const response = await localESimAPI.getTransactionsList({
      ...params,
      transactionRequestType: params.transactionRequestType, // Ensure it matches string expectation
    });

    if (response.withError) {
      throw response;
    }

    return response.body;
  } catch (e: any) {
    console.error({ GetESimTransactionsError: e, message: e?.message });
    throw e;
  }
};

/**
 * Get ordered E-Sim details
 */
export const getOrderDetails = async (params: GetOrderedESimReqType): APIResponse<GetOrderedESimResType> => {
  return await localESimAPI.getOrderedeSIMList(params);
};

/**
 * Get packages consumption
 */
export const getPackageConsumption = async (params: GetPackagesConsumptionReqType): APIResponse<GetPackagesConsumptionResType> => {
  return await localESimAPI.getPackagesConsumption(params);
};

/**
 * Get list of countries supporting E-Sim
 */
export const getCountryList = async (
  params: GetESimCountryListReqType = {},
): APIResponse<GetESimCountryListResType> => {
  return await localESimAPI.getEsimCountryList(params);
};

/**
 * Get list of networks for a package
 */
export const getNetworksList = async (
  params: GetESimNetworksListReqType,
): APIResponse<GetESimNetworksListResType> => {
  return await localESimAPI.getEsimNetworksList(params);
};

/**
 * Get list of regions supporting E-Sim
 */
export const getRegionsList = async (
  params: GetESimRegionsListReqType = {},
): APIResponse<GetESimRegionsListResType> => {
    return await localESimAPI.getEsimRegionsList(params);
};

/**
 * Get list of packages for country/region/global
 */
/**
 * Get list of packages for country/region/global
 */
export const getPackagesList = async (
    params: GetESimPackagesListReqType,
): APIResponse<GetESimPackagesListResType> => {
    return await localESimAPI.getEsimPackgesList(params);
};

/**
 * Get list of Add-Ons (Recharge) packages
 */
export const getAddOnsList = async (
    params: GetESimAddOnsPackagesListReqType,
): APIResponse<GetESimAddOnsPackagesListResType> => {
    return await localESimAPI.getEsimAddOnsPackagesList(params);
};

/**
 * Validate E-Sim purchase
 */
export const validatePurchase = async (
    params: ValidateESimReqType,
): APIResponse<ValidateESimResType> => {
    return await localESimAPI.validateEsim(params);
};

/**
 * Validate E-Sim Add-On (Recharge) purchase
 */
export const validateAddOns = async (
    params: ValidateESimAddOnsReqType,
): APIResponse<ValidateESimAddOnsResType> => {
    return await localESimAPI.validateEsimAddOns(params);
};

/**
 * Execute E-Sim purchase
 */
export const executePurchase = async (
    params: ExecuteESimReqType,
): APIResponse<ExecuteESimResType> => {
    return await localESimAPI.executeEsim(params);
};

/**
 * Execute E-Sim Add-On (Recharge) purchase
 */
export const executeAddOns = async (
    params: ExecuteESimAddOnsReqType,
): APIResponse<ExecuteESimAddOnsResType> => {
    return await localESimAPI.executeEsimAddOns(params);
};


/**
 * E-Sim API - Functional interface
 */
const ESimAPI = {
  getTransactionsList,
  getOrderDetails,
  getPackageConsumption,
  getCountryList,
  getRegionsList,
  getPackagesList,
  getAddOnsList,
  validatePurchase,
  validateAddOns,
  executePurchase,
  executeAddOns,
};

export default ESimAPI;
