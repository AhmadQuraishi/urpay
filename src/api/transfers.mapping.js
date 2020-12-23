// @flow
import type {APIResponseStructureType, APIResponseType} from "../util/types";
import type {
    WalletToMerchantExecutionReqType,
    WalletToMerchantExecutionResType,
    WalletToMerchantValidationReqType,
    WalletToMerchantValidationResType, WalletToMobileExecutionReqType, WalletToMobileExecutionResType,
    WalletToMobileValidationReqType,
    WalletToMobileValidationResType,
    WalletToWalletExecutionReqType,
    WalletToWalletExecutionResType,
    WalletToWalletValidationReqType,
    WalletToWalletValidationResType
} from "./transfers.types";

class TransfersMapping {
    validate: (res: APIResponseStructureType)=>any;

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
            transactionRequestType: req.paymentType,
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
            transactionDescription: req.paymentDescription,
            transactionPurpose: req.paymentPurposeCode,
            transactionRequestType: req.paymentType,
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
                    transactionId: body.transactionReferenceId
                }
            }
        )
    }


    walletToMerchantValidationReq(req: WalletToMerchantValidationReqType): any {
        return ({
            amount: {
                value: req.amt,
                currency: req.currency
            },
            consumerId: req.consumerId,
            transactionRequestType: req.paymentType,
            sourceWalletNumber: req.sourceWalletNum,
            targetTerminalId: req.targetTerminalId
        })
    }

    walletToMerchantValidationRes(res: any): { body: WalletToMerchantValidationResType } & APIResponseType {
        console.log('----',res);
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
        console.log(body)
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
    walletToMerchantExecutionReq(req: WalletToMerchantExecutionReqType): any {
        return ({
            amount: {
                value: req.amt,
                currency: req.currency
            },
            transactionDescription: req.paymentDescription,
            transactionPurpose: req.paymentPurposeCode,
            transactionRequestType: req.paymentType,
            sourceWalletNumber: req.sourceWalletNum,
            targetTerminalId: req.targetTerminalId
        })
    }

    walletToMerchantExecutionRes(res: any): { body: WalletToMerchantExecutionResType } & APIResponseType {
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
                    transactionId: body.transactionReferenceId
                }
            }
        )
    }


    walletToMobileValidationReq(req: WalletToMobileValidationReqType): any {
        return ({
            amount: {
                value: req.amt,
                currency: req.currency
            },
            consumerId: req.consumerId,
            paymentType: req.paymentType,
            sourceWalletNumber: req.sourceWalletNum,
            targetMobileNumber: req.targetMobileNum
        })
    }

    walletToMobileValidationRes(res: any): { body: WalletToMobileValidationResType } & APIResponseType {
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
    walletToMobileExecutionReq(req: WalletToMobileExecutionReqType): any {
        return ({
            amount: {
                value: req.amt,
                currency: req.currency
            },
            transactionDescription: req.paymentDescription,
            transactionPurpose: req.paymentPurposeCode,
            transactionRequestType: req.paymentType,
            sourceWalletNumber: req.sourceWalletNum,
            targetMobileNumber: req.targetMobileNum
        })
    }

    walletToMobileExecutionRes(res: any): { body: WalletToMobileExecutionResType } & APIResponseType {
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
                    transactionId: body.transactionReferenceId
                }
            }
        )
    }


}

export default TransfersMapping
