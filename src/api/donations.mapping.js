import type {APIResponseStructureType, APIResponseType} from '../util/types';
import _ from 'lodash';

import type {
  GetCharityListReqType,
  GetCharityListResType,
  CashBackDonationPreferencesResType,
  JoodFundTransferExecuteReqType,
  JoodFundTransferExecuteResType,
  JoodFundTransferValidationReqType,
  JoodFundTransferValidationResType,
  UpdateCashBackDonationPreferencesReqType,
  UpdateCashBackDonationPreferencesResType,
} from './donations.types';
import {CashBackDonationPreferencesReqType} from './donations.types';

class DonationsMapping {
  validate: (res: APIResponseStructureType) => *;

  constructor(validateFun: any) {
    this.validate = validateFun;
  }

  joodFundTransferValidationReq(req: JoodFundTransferValidationReqType) {
    return {
      amount: {
        currency: req.amount.currency,
        value: req.amount.value,
      },
      sourceWalletNumber: req.sourceWalletNumber,
      charityId: req.charityId,
      donationType: req.donationType,
    };
  }

  joodFundTransferValidationRes(
    res: any,
  ): APIResponseType & {body: JoodFundTransferValidationResType} {
    const body = res.body;
    const header = res.header;

    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      withError: false,
      body: {
        fees: body.fees.map((elm) => {
          return {
            category: elm.category,
            feeAmount: {
              currency: elm.feeAmount.currency,
              value: elm.feeAmount.value,
            },
            isVisible: elm.isVisible,
            mode: elm.mode,
            percentage: elm.percentage,
            type: elm.type,
            vatAmount: {
              currency: elm.vatAmount.currency,
              value: elm.vatAmount.value,
            },
          };
        }),
      },
    };
  }

  joodFundTransferExecuteReq(req: JoodFundTransferExecuteReqType) {
    return {
      amount: {
        currency: req.amount.currency,
        value: req.amount.value,
      },
      sourceWalletNumber: req.sourceWalletNumber,
      charityId: req.charityId,
      donationType: req.donationType,
    };
  }

  joodFundTransferExecuteRes(
    res: any,
  ): APIResponseType & {body: JoodFundTransferExecuteResType} {
    const body = res.body;
    const header = res.header;

    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      withError: false,
      body: {
        fees: body.fees.map((elm) => {
          return {
            category: elm.category,
            feeAmount: {
              currency: elm.feeAmount.currency,
              value: elm.feeAmount.value,
            },
            isVisible: elm.isVisible,
            mode: elm.mode,
            percentage: elm.percentage,
            type: elm.type,
            vatAmount: {
              currency: elm.vatAmount.currency,
              value: elm.vatAmount.value,
            },
          };
        }),
        sourceWalletDebitAmount: {
          currency: body.sourceWalletDebitAmount.currency,
          value: body.sourceWalletDebitAmount.value,
        },
        transactionDateAndTime: body.transactionDateAndTime,
        transactionReferenceId: body.transactionReferenceId,
      },
    };
  }

  getCashBackDonationPreferencesReq(req: CashBackDonationPreferencesReqType) {
    return {};
  }

  getCashBackDonationPreferencesRes(
    res: any,
  ): APIResponseType & {body: CashBackDonationPreferencesResType} {
    const body = res.body;
    const header = res.header;

    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      withError: false,
      body: {
        cashbackDonationPreferences: {
          cashbackDonation: body?.cashbackDonationPreferences?.cashbackDonation,
          createDate: body?.cashbackDonationPreferences?.createDate,
          donationId: body?.cashbackDonationPreferences?.donationId,
          partyId: body?.cashbackDonationPreferences?.partyId,
          productId: body?.cashbackDonationPreferences?.productId,
          updateDate: body?.cashbackDonationPreferences?.updateDate,
          walletNumber: body?.cashbackDonationPreferences?.walletNumber,
        },
      },
    };
  }

  updateCashBackDonationPreferencesReq(
    req: UpdateCashBackDonationPreferencesReqType,
  ) {
    return {cashbackDonation: req.cashbackDonation};
  }

  updateCashBackDonationPreferencesRes(
    res: any,
  ): APIResponseType & {body: UpdateCashBackDonationPreferencesResType} {
    const body = res.body;
    const header = res.header;

    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      withError: false,
      body: {},
    };
  }

  GetCharityListReq(req: GetCharityListReqType) {
    return {
      limit: req.limit,
      offset: req.offset,
    };
  }

  GetCharityListRes(res: any): APIResponseType & {body: GetCharityListResType} {
    const body = res.body;
    const header = res.header;

    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      withError: false,
      body: {
        charitiesList: body.charitiesList.map((elm) => {
          return {
            charityIconUrl: elm.charityIconUrl,
            charityId: elm.charityId,
            charityImageUrl: elm.charityImageUrl,
            charityNameAr: elm.charityNameAr,
            charityNameEn: elm.charityNameEn,
            donationTypesList: elm.donationTypesList.map((att) => {
              return {
                descriptionAr: att.descriptionAr,
                descriptionEn: att.descriptionEn,
                donationIconUrl: att.donationIconUrl,
                donationId: att.donationId,
                donationImageUrl: att.donationImageUrl,
                donationType: att.donationType,
                isActive: att.isActive,
                maxDonation: att.maxDonation,
                minDonation: att.minDonation,
                suggestedDonation: att.suggestedDonation,
                transactionRequestType: att.transactionRequestType,
              };
            }),
            isActive: elm.isActive,
            walletNumber: elm.walletNumber,
          };
        }),
        count: body.count,
      },
    };
  }
}

export default DonationsMapping;
