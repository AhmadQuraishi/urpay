// @flow

import type {APIResponseType} from "./_types";
import type {ExecuteApplePayResType} from "./payments.types";
import type {GetTerminalDisplayResType, WalletManageResType} from "./walletMng.types";


class WalletMngMapping {
    validate: (req: Object)=>*;

    constructor(validateFun) {
        this.validate = validateFun;
    }

    getWalletDtsRes(res): { body: WalletManageResType } & APIResponseType {
        const data = res.data;
        const body: { wallet: {} } = data.body;
        const headers = res.header;

        const validate = this.validate(data);

        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null
            })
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
                walletNumber: body.wallet.walletNumber
            }
        })

    }

    getTerminalDisplayReqMapping(req): any {
        return ({})
    }

    getTerminalDisplayResMapping(res: any): { body: GetTerminalDisplayResType } & APIResponseType {
        const data = res.data;
        const body: { wallet: {} } = data.body;
        const headers = res.header;

        const validate = this.validate(data);

        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null
            })
        }

        return ({
            withError: false,
            body: {
                merchantName: {
                    en: body.merchantTerminal.merchantDisplayNameEn,
                    ar: body.merchantTerminal.merchantDisplayNameEn
                },
                logo: body.merchantTerminal.merchantLogo,
                terminalName: {
                    en: body.merchantTerminal.terminalDisplayNameEn,
                    ar: body.merchantTerminal.terminalDisplayNameAr
                }
            }
        })
    }

}

export default WalletMngMapping
