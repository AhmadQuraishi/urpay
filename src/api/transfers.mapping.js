// @flow
import type {APIResponseStructureType, APIResponseType} from "../util/types";
import type {GetConsumerDetailsResType} from "./consumerMng.types";
import type {
    WalletToWalletExecutionReqType, WalletToWalletExecutionResType,
    WalletToWalletValidationReqType,
    WalletToWalletValidationResType
} from "./transfers.types";

class TransfersMapping {
    validate: (res: APIResponseStructureType)=>*;

    constructor(validateFun: any) {
        this.validate = validateFun;
    }


    walletToWalletValidationReq(req: WalletToWalletValidationReqType): any {
        return ({
            amount: {
                value: req.amt,
                currency: req.currency
            },
            consumerId: req.consumerId,
            paymentType: req.paymentType,
            sourceWalletNumber: req.sourceWalletNum,
            targetWalletNumber: req.targetWalletNum
        })
    }

    walletToWalletValidationRes(res: any): { body: WalletToWalletValidationResType } & APIResponseType {
        const body = res.body;
        const header = res.header;

        const validate = this.validate(header);

        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null
            })
        }

        return (
            {
                withError: false,
                body: body.fees.map(fees => ({
                    category: fees.category,
                    feeAmt: {value: fees.feeAmount.value, currency: fees.feeAmount.currency},
                    percentage: fees.percentage,
                    paymentType: fees.type,
                    vatAmt: {value: fees.vatAmount.value, currency: fees.vatAmount.currency}
                }))
            }
        )
    }


    //todo check with BE why we are getting array of fees, what is the scenario
    walletToWalletExecutionReq(req: WalletToWalletExecutionReqType): any {
        return ({
            amount: {
                value: req.amt,
                currency: req.currency
            },
            paymentDescription: req.paymentDescription,
            paymentPurpose: req.paymentPurposeCode,
            paymentType: req.paymentType,
            sourceWalletNumber: req.sourceWalletNum,
            targetWalletNumber: req.targetWalletNum
        })
    }

    walletToWalletExecutionRes(res: any): { body: WalletToWalletExecutionResType } & APIResponseType {
        const body = res.body;
        const header = res.header;

        const validate = this.validate(header);

        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null
            })
        }

        return (
            {
                withError: false,
                body: {
                    newBalance: {currency: body.newBalance.currency, value: body.newBalance.value},
                    transactionId: body.transactionId
                }
            }
        )
    }


}

export default TransfersMapping
