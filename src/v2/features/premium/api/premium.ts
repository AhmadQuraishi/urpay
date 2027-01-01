import {getUserWallets} from 'src/redux/redux.selectors';
import type {CallAPITypes} from 'src/types';

import SharedMapping from 'src/api/index.mapping';
import {RootReducer} from '../../../../../App';
import type {APIResponseT} from 'src/api/index.types';
import type {
  PremiumConfirmReqType,
  PremiumConfirmResType,
  PremiumInterface,
  PremiumPeriodsReqType,
  PremiumPeriodsResType,
  PremiumSubscriptionsReqType,
  PremiumSubscriptionsResType,
  PremiumUpdatePlanReqType,
  PremiumUpdatePlanResType,
  PremiumUpdateStatusReqType,
  PremiumUpdateStatusResType,
  PremiumValidateReqType,
  PremiumValidateResType,
} from './premium.types';

class Premium extends SharedMapping implements PremiumInterface {
  CallAPI: CallAPITypes;
  CONSTANTS: any;

  constructor(validationFunction: any, callAPI: CallAPITypes, Constants: any) {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  async getPremiumPeriods(
    req: PremiumPeriodsReqType
  ): APIResponseT<PremiumPeriodsResType> {
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: 'v1/consumer/premium',
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        req
      );
      return Promise.resolve(
        this.apiResponseHandler<PremiumPeriodsResType>(response!)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async validatePremium(
    req: PremiumValidateReqType
  ): APIResponseT<PremiumValidateResType> {
    try {
      const wallets = getUserWallets(RootReducer.getState());
      const response = await this.CallAPI(
        'post',
        {
          url: `v1/consumer/premium/wallets/${wallets[0].id}/validate`,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        req
      );
      return Promise.resolve(
        this.apiResponseHandler<PremiumValidateResType>(response!)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async updatePremiumStatus(
    req: PremiumUpdateStatusReqType
  ): APIResponseT<PremiumUpdateStatusResType> {
    try {
      const response = await this.CallAPI(
        'put',
        {
          url: 'v1/urpay-premium/subscriptions/status/update',
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        req
      );
      return Promise.resolve(
        this.apiResponseHandler<PremiumUpdateStatusResType>(response!)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async updatePremiumPlan(
    req: PremiumUpdatePlanReqType
  ): APIResponseT<PremiumUpdatePlanResType> {
    try {
      const response = await this.CallAPI(
        'put',
        {
          url: 'v1/urpay-premium/subscriptions/plan/update',
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        req
      );
      return Promise.resolve(
        this.apiResponseHandler<PremiumUpdatePlanResType>(response!)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getPremiumSubscriptions(
    req: PremiumSubscriptionsReqType
  ): APIResponseT<PremiumSubscriptionsResType> {
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: 'v1/urpay-premium/subscriptions/inquiry',
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        req
      );
      return Promise.resolve(
        this.apiResponseHandler<PremiumSubscriptionsResType>(response!)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async confirmPremiumSubscriptions(
    req: PremiumConfirmReqType
  ): APIResponseT<PremiumConfirmResType> {
    try {
      const wallets = getUserWallets(RootReducer.getState());
      const response = await this.CallAPI(
        'post',
        {
          url: `v1/consumer/premium/wallets/${wallets[0].id}/execute`,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        req
      );
      return Promise.resolve(
        this.apiResponseHandler<PremiumConfirmResType>(response!)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default Premium;
