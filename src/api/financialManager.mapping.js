// @flow
import moment from 'moment';
import type {APIResponseStructureType, APIResponseType} from '../util/types';
import type {
  getAggregatedBalancessDataReqType,
  getConnectedAccountsReqType,
  getAggregatedLiabilitiesDataReqType,
  getLiabilitiesDetailsDataReqType,
  getTransactionsListReq,
} from './financialManager.types';
import {Util} from '../util';
import i18n from '../i18next/i18n';

const isArabic = () => i18n.language === 'ar';

class FinancialManagerMapping {
  validate: (res: APIResponseStructureType) => *;

  constructor(validateFun: any) {
    this.validate = validateFun;
    this.openBankingLogo = {};
  }

  getAggregatedBalancessDataReq(req: getAggregatedBalancessDataReqType) {
    return {
      walletNumber: req.walletNumber,
      aggregateLevel: req.aggregateLevel,
      currencies: req.currencies,
      paspIds: req.paspIds,
      urpayAccountIds: req.urpayAccountIds,
    };
  }

  aggregatedBalancessDataRes(res: any): {body: any | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const httpHeader = res.http_header;
    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      ...body?.balances,
      currencies: body?.balances?.currencies?.map((data) => {
        return {
          ...data,
          pasps: data?.pasps?.map((paspdata) => {
            return {
              ...paspdata,
              bankLogo: this.openBankingLogo?.[paspdata?.paspId],
            };
          }),
        };
      }),
    };
  }

  getConnectedAccountsDataReq(req: getConnectedAccountsReqType) {
    return {
      limit: req.limit,
      offset: req.offset,
      walletNumber: req.walletNumber,
      accountNumber: req.accountNumber,
      accountSubType: req.accountSubType,
      currency: req.currency,
      paspName: req.paspName,
    };
  }
  getConnectedAccountsDataRes(res: any): {body: any | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const httpHeader = res.http_header;
    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      accounts: body?.accounts?.map((account) => {
        return {
          id: account?.id,
          accountId: account?.accountId,
          paspId: account?.paspId,
          bankName: isArabic() ? account?.paspNameAr : account?.paspNameEn,
          bankLogo: this.openBankingLogo?.[account?.paspId],
          accountSubType: account?.AccountSubType,
          accountNumber: account?.accountNumber,
        };
      }),
      count: body?.count,
    };
  }

  getAggregatedLiabilitiesDataReq(req: getAggregatedLiabilitiesDataReqType) {
    return {
      currencies: req?.currencies,
      paspIds: req?.paspIds,
      urpayAccountIds: req?.urpayAccountIds,
    };
  }
  aggregatedLiabilitiesRes(res: any): {body: any | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const httpHeader = res.http_header;
    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      liabilities: body?.liabilities,
    };
  }

  getLiabilitiesDetailsDataReq(req: getLiabilitiesDetailsDataReqType) {
    return {
      currencies: req?.currencies,
      paspIds: req?.paspIds,
      urpayAccountIds: req?.urpayAccountIds,
    };
  }
  liabilitiesDetailsDataRes(res: any): {body: any | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const httpHeader = res.http_header;
    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      liabilities: body?.liabilities?.currencies?.map((liability) => {
        return {
          ...liability,
          accounts: liability?.accounts?.map((account) => {
            return {
              ...account,
              bankLogo: this.openBankingLogo?.[account?.paspId],
            };
          }),
        };
      }),
    };
  }

  getAnalyticsDataReq(req: getAnalyticsDataReqType) {
    return {
      currencies: req?.currencies,
      fillMissingIntervalsGaps: req?.fillMissingIntervalsGaps,
      urpayAccountIds: req?.urpayAccountIds,
      fromDate: req?.fromDate,
      paspIds: req?.paspIds,
      toDate: req?.toDate,
      view: req?.view,
    };
  }
  getAnalyticsDataRes(res: any): {body: any | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const httpHeader = res.http_header;
    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      analyticsDetails: body?.analyticsDetails,
    };
  }

  getAgreegatedTransationsListReq(req: getTransactionsListReq) {
    return {
      currencies: req?.currencies,
      urpayAccountIds: req?.urpayAccountIds,
      fromDate: req?.fromDate,
      paspIds: req?.paspIds,
      toDate: req?.toDate,
      isLastN: req?.isLastN,
      lastN: req?.lastN,
      limit: req.limit,
      offset: req.offset,
      paspName: req?.paspName,
      sortByList: req?.sortByList,
      sortDirectionList: req?.sortDirectionList,
      subTransactionTypes: req?.subTransactionTypes,
      transactionTypes: req?.transactionTypes,
    };
  }

  getAgreegatedTransationsListDataRes(
    res: any
  ): {body: any | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const httpHeader = res.http_header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      transactions: body?.transactions?.map((transaction) => {
        return {
          creditDebitIndicator: transaction?.creditDebitIndicator,
          paspId: transaction?.paspId,
          subTransactionType: transaction?.subTransactionType,
          transactionId: transaction?.transactionId,
          transactionType: transaction?.transactionType?.code,
          bankLogoUrl: this.openBankingLogo?.[transaction?.paspId],
          transactionRequestType:
            transaction?.additionalAttributes['1']?.fieldValue ||
            transaction?.transactionType?.code,
          transactionDate: transaction?.additionalAttributes['2']?.fieldValue,
          amount: transaction?.additionalAttributes['5']?.fieldValue,
          currency: transaction?.additionalAttributes['6']?.fieldValue,
        };
      }),
      count: body?.count,
    };
  }

  getTransationsLookupListDataRes(
    res: any
  ): {body: any | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const httpHeader = res.http_header;
    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      lookupItems: body?.lookupItems,
    };
  }

  getTransationDetailsRes(res: any): {body: any | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const httpHeader = res.http_header;
    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      transactionDetails: {
        ...body,
        attributes: Object.keys(body?.additionalAttributes).map(
          (attribute, index) => {
            return {
              label:
                body?.additionalAttributes?.[attribute.toString()]
                  .fieldLabelKey,
              value:
                body?.additionalAttributes?.[attribute.toString()].fieldValue,
            };
          }
        ),
      },
    };
  }
}

export default FinancialManagerMapping;
