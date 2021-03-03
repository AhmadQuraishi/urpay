// @flow
import _ from 'lodash';
import type {APIResponseType} from './_types';
import type {ExecuteApplePayResType} from './payments.types';
import type {
    GetTerminalDisplayReqType,
    GetTerminalDisplayResType,
    GetTierDetailsReqType,
    WalletManageResType,
} from './walletMng.types';


class WalletMngMapping {
    validate: (req: Object)=>*;

    constructor(validateFun) {
        this.validate = validateFun;
    }

    getWalletDtsRes(res): { body: WalletManageResType } & APIResponseType {
        const body: { wallet: {} } = res.body;
        const headers = res.header;

        const validate = this.validate(headers);

        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }

        return ({
            withError: false,
            body: {
                availableBalance: body.wallet.availableBalance,
                closingBalance: body.wallet.closingBalance,
                currency: body.wallet.currency,
                currentBalance: body.wallet.currentBalance,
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
        });

    }

    getTerminalDisplayReqMapping(req: GetTerminalDisplayReqType): any {
        return ({});
    }

    getTerminalDisplayResMapping(res: any): { body: GetTerminalDisplayResType } & APIResponseType {
        const body: { wallet: {} } = res.body;
        const headers = res.header;

        const validate = this.validate(headers);

        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }

        return ({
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
        });
    }

    getTierDetailsReqMapping(req: GetTierDetailsReqType): * {
        return ({});
    };

    getTierDetailsResMapping(res: *): * {
        const body = res.body;
        const headers = res.header;

        const validate = this.validate(headers);

        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }

        const allowedTxnGroups = _.filter(body.tier.allowedTransactionGroups, (x) => {
            return (x.incomingMonthlyLimit > -1 && x.outgoingMonthlyLimit > -1);
        });
        const allowedTxnRequest = _.filter(body.tier.allowedTransactionRequestTypes, (x) => {
            return (x.maxTransactionAmountLimit > -1 && x.minTransactionAmountLimit > -1);
        });
        return ({
            withError: false,
            body: {
                id: body.tier.id,
                code: body.tier.code,
                description: {en: body.tier.descriptionEn, ar: body.tier.descriptionAr},
                incomingMonthlyLimit: body.tier.incomingMonthlyLimit,
                outgoingMonthlyLimit: body.tier.outgoingMonthlyLimit,
                allowedTransactionGroups: allowedTxnGroups.map(group => ({
                    incomingMonthlyLimit: group.incomingMonthlyLimit,
                    outgoingMonthlyLimit: group.outgoingMonthlyLimit,
                    transactionGroupCode: group.transactionGroupCode,
                    transactionGroupId: group.transactionGroupId,
                })),
                allowedTransactionRequestTypes: allowedTxnRequest.map(type => ({
                    maxTransactionAmountLimit: type.maxTransactionAmountLimit,
                    minTransactionAmountLimit: type.minTransactionAmountLimit,
                    transactionRequestTypeCode: type.transactionRequestTypeCode,
                    transactionRequestTypeId: type.transactionRequestTypeId,
                })),
            },
        });
    };

}

export default WalletMngMapping;
