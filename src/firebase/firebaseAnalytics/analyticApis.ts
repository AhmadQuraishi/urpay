import {Util} from 'urpay/utils/index';

type RemittanceRequest = {
  transactionRequestType: string;
  deliveryOption: string;
  receiveCountry?: string;
  receiveCurrency?: string;
  targetCountry?: string;
  targetAmount?: {currency: string};
};
export const buildRemittanceEventData = (req: RemittanceRequest) => {
  try {
    const receiveCountry = req.receiveCountry ?? req.targetCountry ?? 'UNKNOWN';
    const receiveCurrency =
      req.receiveCurrency ?? req.targetAmount?.currency ?? 'UNKNOWN';
    const {
      transactionRequestType,
      deliveryOption = Util.Constants.MONEY_GRAM_DELIVRY_OPTIONS_CONSTANT
        .BANK_DEPOSIT,
    } = req;

    return {
      mto: transactionRequestType,
      country: receiveCountry,
      corridor: `${receiveCountry}-${transactionRequestType}-${deliveryOption}-${receiveCurrency}`,
      country_mto: `${receiveCountry}-${transactionRequestType}`,
      delivery: `${deliveryOption}`,
      mto_delivery: `${transactionRequestType}-${deliveryOption}`,
      country_delivery: `${receiveCountry}-${deliveryOption}`,
      country_mto_delivery: `${receiveCountry}-${transactionRequestType}-${deliveryOption}`,
    };
  } catch (error) {}
};
export const REMITTANCE_DATA = {
  REMITTANCE_VALIDATION_FAILED: 'REMITTANCE_VALIDATION_FAILED',
  REMITTANCE_VALIDATION_SUCCESS: 'REMITTANCE_VALIDATION_SUCCESS',
  REMITTANCE_EXECUTE_SUCCESS: 'REMITTANCE_EXECUTE_SUCCESS',
  REMITTANCE_EXECUTE_FAILED: 'REMITTANCE_EXECUTE_FAILED',
  FAILED: 'FAILED',
  SUCCESS: 'SUCCESS',
};
