import i18n from 'src/i18next/i18n';
import {Util} from 'src/util';
import type {APIConstantsInterface} from 'src/api/_constants.types';
import type {APIResponseT} from 'src/api/index.types';
import type {CallAPITypes} from 'src/types';

import {
  AddSadadBillReqType,
  GetSavedSadadBillsResType,
  GetScheduledDuePaymentsReqType,
  GetScheduledDuePaymentsResType,
  GetScheduledPaymentsListAPIResType,
  SadadBillBulkInitiateReqType,
  SadadBillBulkValidateReqType,
  SadadBillBulkValidateResType,
  SadadBillDeleteReqType,
  SadadBillDetailsResType,
  SadadBillerDetailsResType,
  SadadBillersListResType,
  SadadBillsDetailsReqType,
  SadadScheduledDuePayments,
  ScheduleSadadBillReqType,
  ScheduleSadadListReqType,
  UpdateSadadBillReqType,
  UpdateScheduledStatusReqType,
} from './types';
import type {SadadInterface} from './types';
import SharedMapping from 'src/api/index.mapping';

class SADAD extends SharedMapping implements SadadInterface {
  CallAPI: CallAPITypes;
  CONSTANTS: APIConstantsInterface;

  constructor(
    validationFunction: any,
    callAPI: CallAPITypes,
    Constants: APIConstantsInterface
  ) {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  async GetSadadBillerDetails(
    billId: string
  ): APIResponseT<SadadBillerDetailsResType> {
    const requestData = {
      language: i18n.language === 'ar' ? 'AR' : 'EN',
    };
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: `v1/sadad/billers/${billId}`,
          type: this.CONSTANTS.API_URL_TYPES.SADAD,
        },
        {},
        {},
        requestData,
        {timeout: Util.RemoteConfig.getGeneralTimeout()},
        false,
        {},
        {TTL: 60 * 24, enabled: true}
      );
      return Promise.resolve(
        this.apiResponseHandler<SadadBillerDetailsResType>(response!)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async GetSadadBillersList(): APIResponseT<SadadBillersListResType> {
    const requestData = {
      language: i18n.language === 'ar' ? 'AR' : 'EN',
    };
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: 'v1/sadad/billers',
          type: this.CONSTANTS.API_URL_TYPES.SADAD,
        },
        {},
        {},
        requestData,
        {timeout: Util.RemoteConfig.getGeneralTimeout()},
        false,
        {},
        {TTL: 60 * 24, enabled: true}
      );
      return Promise.resolve(
        this.apiResponseHandler<SadadBillersListResType>(response!)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async GetSavedSadadBills(
    invalidateCache: boolean = false
  ): APIResponseT<GetSavedSadadBillsResType> {
    const requestData = {
      includePayments: false,
      includeBillSummaryAmount: false,
      includeExactPayment: true,
      includePaidBills: false,
    };

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: 'v3/sadad/associated-bills',
          type: this.CONSTANTS.API_URL_TYPES.SADAD,
        },
        {},
        {},
        requestData,
        {timeout: 15 * (60 * 1000)},
        invalidateCache
      );
      return Promise.resolve(
        this.apiResponseHandler<GetSavedSadadBillsResType>(response!)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async GetSadadBillDetails(
    req: SadadBillsDetailsReqType
  ): APIResponseT<SadadBillDetailsResType> {
    const requestData = {
      ...req,
      includePaymentRanges: req.includePaymentRanges ?? false,
      includePayments: req.includePayments ?? false,
      includeExactPayment: req.includeExactPayment ?? true,
      includePaidBills: req.includePaidBills ?? false,
      includeBillSummaryAmount: req.includeBillSummaryAmount ?? false,
    };
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: 'v1/sadad/bills/details-inquiry',
          type: this.CONSTANTS.API_URL_TYPES.SADAD,
        },
        {},
        {},
        requestData
      );
      return Promise.resolve(
        this.apiResponseHandler<SadadBillDetailsResType>(response!)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async AddSadadBill(req: AddSadadBillReqType): APIResponseT<any> {
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: 'v2/sadad/associated-bills/add',
          type: this.CONSTANTS.API_URL_TYPES.SADAD,
        },
        req
      );
      return Promise.resolve(this.apiResponseHandler<any>(response!));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async InitiSadadBulkPayment(
    req: SadadBillBulkInitiateReqType
  ): APIResponseT<any> {
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: 'v1/payments/sadad/bulk-bills/initiate',
          type: this.CONSTANTS.API_URL_TYPES.SADAD,
        },
        req,
        {},
        {},
        {timeout: Util.RemoteConfig.getPaymentTimeout()}
      );
      return Promise.resolve(this.apiResponseHandler<any>(response!));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async ValidSadadBulkPayment(
    req: SadadBillBulkValidateReqType
  ): APIResponseT<SadadBillBulkValidateResType> {
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: 'v1/payments/sadad/bulk-bills/validate',
          type: this.CONSTANTS.API_URL_TYPES.SADAD,
        },
        req,
        {}
      );
      return Promise.resolve(
        this.apiResponseHandler<SadadBillBulkValidateResType>(response!, {withHttpHeaders: true})
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async DeleteSadadBill(req: SadadBillDeleteReqType): APIResponseT<any> {
    try {
      const response = await this.CallAPI(
        'delete',
        {
          url: `v2/sadad/associated-bills/${req.billId}`,
          type: this.CONSTANTS.API_URL_TYPES.SADAD,
        },
        {action: 'delete'},
        {}
      );
      return Promise.resolve(this.apiResponseHandler<any>(response!));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async UpdateSadadBill(req: UpdateSadadBillReqType): APIResponseT<any> {
    try {
      const response = await this.CallAPI(
        'put',
        {
          url: `v1/sadad/bills/${req.billId}`,
          type: this.CONSTANTS.API_URL_TYPES.SADAD,
        },
        {alias: req.alias}
      );
      return Promise.resolve(this.apiResponseHandler<any>(response!));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async ValidateScheduleSadadBill(
    req: ScheduleSadadBillReqType
  ): APIResponseT<{}> {
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: 'v1/sadad/scheduled/bill/payment-eligibility',
          type: this.CONSTANTS.API_URL_TYPES.SADAD,
        },
        req
      );
      return Promise.resolve(
        this.apiResponseHandler<any>(response!, {withHttpHeaders: true})
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async ScheduleSadadBill(req: ScheduleSadadBillReqType): APIResponseT<any> {
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: 'v1/sadad/scheduled-payment/add',
          type: this.CONSTANTS.API_URL_TYPES.SADAD,
        },
        req
      );
      return Promise.resolve(this.apiResponseHandler(response!));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async GetSadadScheduledBills(
    req: ScheduleSadadListReqType
  ): APIResponseT<GetScheduledPaymentsListAPIResType> {
    const request = {
      ...req,
      status: req.status ? req.status.join(',') : undefined,
    };
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: 'v1/sadad/scheduled/bill/settings-view',
          type: this.CONSTANTS.API_URL_TYPES.SADAD,
        },
        {},
        {},
        request
      );
      return Promise.resolve(this.apiResponseHandler(response!));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async UpdateScheduledBillStatus(
    req: UpdateScheduledStatusReqType
  ): APIResponseT<any> {
    try {
      const response = await this.CallAPI(
        'put',
        {
          url: 'v1/sadad/scheduled-payment/status',
          type: this.CONSTANTS.API_URL_TYPES.SADAD,
        },
        req
      );
      return Promise.resolve(this.apiResponseHandler<any>(response!));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async UpdateBillScheduled(
    req: ScheduleSadadBillReqType & {
      scheduledPaymentId: string;
    }
  ): APIResponseT<any> {
    try {
      const response = await this.CallAPI(
        'put',
        {
          url: 'v1/scheduled/bill/payment-edit',
          type: this.CONSTANTS.API_URL_TYPES.SADAD,
        },
        req
      );
      return Promise.resolve(this.apiResponseHandler<any>(response!));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async GetScheduledDePayments(
    req: GetScheduledDuePaymentsReqType
  ): APIResponseT<GetScheduledDuePaymentsResType> {
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: 'v1/scheduled/bill/due-payment',
          type: this.CONSTANTS.API_URL_TYPES.SADAD,
        },
        {},
        {},
        req
      );
      return Promise.resolve(
        this.apiResponseHandler<GetScheduledDuePaymentsResType>(response!)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default SADAD;
