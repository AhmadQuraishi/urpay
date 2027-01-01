// @flow
import _ from 'lodash';
import type {APIResponseType} from './_types';
import type {ExecuteApplePayResType} from './payments.types';
import type {
  GetHoldBalanceReqType,
  GetHoldBalanceResType,
  GetOutgoingHoldTransactionsResType,
  GetOutgoingHoldAmountsResType,
  GetTerminalDisplayReqType,
  GetTerminalDisplayResType,
  GetTierDetailsReqType,
  WalletManageResType,
} from './walletMng.types';

class WalletMngMapping {
  validate: (req: Object) => *;

  constructor(validateFun) {
    this.validate = validateFun;
  }

  getWalletDtsRes(res): {body: WalletManageResType} & APIResponseType {
    const body: {wallet: {}} = res.body;
    const headers = res.header;

    const validate = this.validate(headers);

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
        availableBalance: body.wallet.availableBalance,
        closingBalance: body.wallet.closingBalance,
        currency: body.wallet.currency,
        currentBalance: body.wallet.currentBalance,
        holdBalance: body.wallet.holdBalance,
        id: body.wallet.id,
        isDefault: body.wallet.isDefault,
        openingBalance: body.wallet.openingBalance,
        ownerPartyId: body.wallet.ownerPartyId,
        status: body.wallet.status,
        tierId: body.wallet.tierId,
        type: body.wallet.type,
        valueDate: body.wallet.valueDate,
        virtualIBAN: body.wallet.virtualIBAN,
        walletNumber: body.wallet.walletNumber,
      },
    };
  }

  getTerminalDisplayReqMapping(req: GetTerminalDisplayReqType): any {
    return {};
  }

  getTerminalDisplayResMapping(
    res: any
  ): {body: GetTerminalDisplayResType} & APIResponseType {
    const body: {wallet: {}} = res.body;
    const headers = res.header;

    const validate = this.validate(headers);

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
        merchantName: {
          en: body.merchantTerminal.merchantDisplayNameEn,
          ar: body.merchantTerminal.merchantDisplayNameAr,
        },
        logo: body.merchantTerminal.merchantLogo,
        terminalName: {
          en: body.merchantTerminal.terminalDisplayNameEn,
          ar: body.merchantTerminal.terminalDisplayNameAr,
        },
      },
    };
  }

  getTierDetailsReqMapping(req: GetTierDetailsReqType): * {
    return {};
  }

  getTierDetailsResMapping(res: *, allowAllTxnGroups?: boolean): * {
    const body = res.body;
    const headers = res.header;

    const validate = this.validate(headers);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    const allowedTxnGroups = body.tier.allowedTransactionGroups;
    const allowedTxnRequest = _.filter(
      body.tier.allowedTransactionRequestTypes,
      (x) => {
        return (
          (x.maxTransactionAmountLimit > -1 &&
            x.minTransactionAmountLimit > -1) ||
          ['FAMILY_TOPUP', 'FAMILY_AUTO_TOPUP'].includes(
            x.transactionRequestTypeCode
          )
        );
      }
    );
    return {
      withError: false,
      body: {
        id: body.tier.id,
        code: body.tier.code,
        description: {
          en: body.tier.descriptionEn,
          ar: body.tier.descriptionAr,
        },
        incomingMonthlyLimit: body.tier.incomingMonthlyLimit,
        outgoingMonthlyLimit: body.tier.outgoingMonthlyLimit,
        outgoingDailyLimit: body.tier.outgoingDailyLimit,
        maxBalance: body.tier.maxBalance,
        allowedTransactionGroups: allowedTxnGroups.map((group) => ({
          incomingMonthlyLimit: group.incomingMonthlyLimit,
          outgoingMonthlyLimit: group.outgoingMonthlyLimit,
          transactionGroupCode: group.transactionGroupCode,
          transactionGroupId: group.transactionGroupId,
        })),
        allowedTransactionRequestTypes: (allowAllTxnGroups
          ? body.tier.allowedTransactionRequestTypes
          : allowedTxnRequest
        ).map((type) => ({
          maxTransactionAmountLimit: type.maxTransactionAmountLimit,
          minTransactionAmountLimit: type.minTransactionAmountLimit,
          transactionRequestTypeCode: type.transactionRequestTypeCode,
          transactionRequestTypeId: type.transactionRequestTypeId,
        })),
      },
    };
  }

  getHoldBalanceReqMapping(req: GetHoldBalanceReqType): * {
    return {
      // limit: req.limit,
      // offset: req.offset,
      // walletNumber: req.walletNumber,
    };
  }

  getHoldBalanceResMapping(res: GetHoldBalanceResType): * {
    const body = res.body;
    const headers = res.header;

    const validate = this.validate(headers);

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
        count: body.count,
        holdCreditTransactions: body.holdCreditTransactions.map((elm) => {
          return {
            counterpartPartyNameAr: elm.counterpartPartyNameAr,
            counterpartPartyNameEn: elm.counterpartPartyNameEn,
            holdAmount: {
              currency: elm.holdAmount.currency,
              value: elm.holdAmount.value,
            },
            lockType: elm.lockType,
            transactionAmount: {
              currency: elm.transactionAmount.currency,
              value: elm.transactionAmount.value,
            },
            transactionDate: elm.transactionDate,
            transactionType: elm.transactionType,
          };
        }),
        holdCreditWallet: {
          walletAvailableBalance: body.holdCreditWallet.walletAvailableBalance,
          walletCurrency: body.holdCreditWallet.walletCurrency,
          walletCurrentBalance: body.holdCreditWallet.walletCurrentBalance,
        },
      },
    };
  }

  getOutgoingHoldTransactionsRes(res: GetOutgoingHoldTransactionsResType): * {
    const body = res.body;
    const headers = res.header;

    const validate = this.validate(headers);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      withError: false,
      body,
    };
  }

  getOutgoingHoldAmountsRes(res: GetOutgoingHoldAmountsResType): * {
    const body = res.body;
    const headers = res.header;

    const validate = this.validate(headers);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      withError: false,
      body,
    };
  }
}

export default WalletMngMapping;
