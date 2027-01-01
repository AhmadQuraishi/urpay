import API from 'urpay/api';
import { PROVIDERS } from '../../../util/constants';

export interface IValidateRechargeFeeParams {
  providerId: string;
  serviceNumber: string;
  walletNumber: string;
  productId: string;
}

const validateByProvider = ({
  providerId,
  serviceNumber,
  walletNumber,
  productId,
}: IValidateRechargeFeeParams) => {
  const sawaRecharge = API.API_Calls.SawaRechargeV2;
  switch (providerId) {
    case PROVIDERS.ZAIN:
      return sawaRecharge.validateZainRechargeFee({
        serviceNumber,
        walletNumber,
        productId,
      });
    case PROVIDERS.MOBILY:
      return sawaRecharge.validateMobilyRechargeFee({
        serviceNumber,
        walletNumber,
        productId,
      });
    default:
      return sawaRecharge.getSawaRechargeFee({
        mobileNumber: serviceNumber,
        walletNumber,
        productId,
      });
  }
};

/** Validates the recharge fee with the provider's endpoint and returns the execute payload. */
export const validateRechargeFee = async (params: IValidateRechargeFeeParams) => {
  const response = await validateByProvider(params);
  if (response.withError === true) {
    throw response;
  }
  return response.body;
};
