import type {APIResponseStructureType, APIResponseType} from "../util/types";
import {
    MoneyGiftFundTransferReqType,
    MoneyRequestUpdateReqType,
    MoneyRequestUpdateResType,
    MoneyGiftFundTransferResType,
    MoneyRequestListInquiryReqType,
    MoneyRequestListInquiryResType,
    MoneyRequestDetailsInquiryReqType,
    MoneyRequestDetailsInquiryResType,
    MoneyRequestValidateResType,
    MoneyRequestValidateReqType,
    MoneyRequestCreateReqType,
    MoneyRequestCreateResType

}

from "./moneyRequest.types"
import type {MoneyRequestValidateReqType} from "./moneyRequest.types";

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
            txnRefNum: body.transactionReferenceNumber,
            paymentRefNum: body.paymentReferenceNumber,
            require3DSecurity: body.secure3DFlg === true,
            callBack3DSecurityURL: body.secure3DCallbackURL,
            status: body.status,
        }
    }
)
class moneyRequestMapping {
    validate: (res: APIResponseStructureType)=>*;

    constructor(validateFun: any) {
        this.validate = validateFun;
    }

    async moneyGiftFundTransferReq(req:MoneyGiftFundTransferReqType):any{
        return({
            amount: {
                currency:req.amount.currency ,
                value: req.amount.value
            },
            sourceWalletNumber: req.sourceWalletNumber,
            targetMobileNumber: req.targetMobileNumber,
            transactionRequestType: req.transactionRequestType
        })



    }
    async moneyGiftFundTransferRes(res:MoneyGiftFundTransferResType):any{

        const header = res.header
        const body = res.body
        const validate =this.validate(header)
            if(validate !==null){
                return({
                    withError:true,
                    errorCode:validate,
                    body:null
                })
        }
return({
    fees:body.fees.map(element=>({
        category:element.category,
        feeAmount:{
            currency: element.feeAmount.currency,
            value: element.feeAmount.value,
            percentage:element.percentage}
            type: element.type,
            vatAmount: {
                currency: element.vatAmount.currency,
                value: element.vatAmount.value
        },
    })),
    transactionReferenceId: body.transactionReferenceId
})

    }

    async moneyRequestUpdateReq(req:MoneyRequestUpdateReqType):any{
        return({
            moneyRequestId:req.moneyRequestId,
            moneyRequestUpdateDetails:{
            action: req.moneyRequestUpdateDetails.action,
            receiverComments: req.moneyRequestUpdateDetails.receiverComments,
            sourceWalletNumber: req.moneyRequestUpdateDetails.sourceWalletNumber}
        })



    }
    async moneyRequestUpdateRes(res:MoneyRequestUpdateResType):any{

        const header = res.header
        const body = res.body
        const validate =this.validate(header)
        if(validate !==null){
            return({
                withError:true,
                errorCode:validate,
                body:null
            })
        }
        return({
            requestStatus: body.requestStatus
        })

    }

    async moneyRequestListInquiryReq(req:MoneyRequestListInquiryReqType):any{
        return({
            onlyPending: req.onlyPending,
            requesterTerminalId: req?.requesterTerminalId,
            requestUserRole: req.requestUserRole

        })



    }
    async moneyRequestListInquiryRes(res:MoneyRequestListInquiryResType):any{

        const header = res.header
        const body = res.body
        const validate =this.validate(header)
        if(validate !==null){
            return({
                withError:true,
                errorCode:validate,
                body:null
            })
        }
        return({
            moneyRequests: body.moneyRequests.map(element=>({
                amount: {
                    currency: element.amount.currency,
                    value: element.amount.value
                },
                receiverNameAr: element.receiverNameAr,
                receiverNameEn: element.receiverNameEn,
                requestDateAndTime: element.requestDateAndTime,
                requesterNameAr: element.requesterNameAr,
                requesterNameEn: element.requesterNameEn,
                status: element.status
            }))

        })

    }

    async moneyRequestDetailsInquiryReq(req:MoneyRequestDetailsInquiryReqType):any{
        return({
            moneyRequestId:req.moneyRequestId

        })



    }
    async moneyRequestDetailsInquiryRes(res:MoneyRequestDetailsInquiryResType):any{

        const header = res.header
        const body = res.body
        const validate =this.validate(header)
        if(validate !==null){
            return({
                withError:true,
                errorCode:validate,
                body:null
            })
        }
        return({
            moneyRequest: {
                amount: {
                    currency: body.moneyRequest.amount.currency,
                    value: body.moneyRequest.amount.value
                },
                receiverComments: body.moneyRequest.receiverComments,
                receiverLogo: body.moneyRequest.receiverLogo,
                receiverMobileNumber: body.moneyRequest.receiverMobileNumber,
                receiverNameAr: body.moneyRequest.receiverNameAr,
                receiverNameEn: body.moneyRequest.receiverNameEn,
                receiverWalletNumber: body.moneyRequest.receiverWalletNumber,
                requestDateAndTime: body.moneyRequest.requestDateAndTime,
                requesterLogo: body.moneyRequest.requesterLogo,
                requesterMerchantId: body.moneyRequest.requesterMerchantId,
                requesterMobileNumber: body.moneyRequest.requesterMobileNumber,
                requesterNameAr: body.moneyRequest.requesterNameAr,
                requesterNameEn: body.moneyRequest.requesterNameEn,
                requesterTerminalId: body.moneyRequest.requesterTerminalId,
                requesterWalletNumber: body.moneyRequest.requesterWalletNumber,
                status: body.moneyRequest.status,
                transactionDescription: body.moneyRequest.transactionDescription,
                transactionPurpose: body.moneyRequest.transactionPurpose
            }}

        )

}
    async moneyRequestValidateReq(req:MoneyRequestValidateReqType):any{
        return({
            amount: {
                currency: req.amount.currency,
                value: req.amount.value
            },
            receiverMobileNumber: req.receiverMobileNumber,
            requesterMobileNumber: req.requesterMobileNumber,
            requesterTerminalId: req.requesterTerminalId,
            requesterWalletNumber: req.requesterWalletNumber,
            transactionRequestType: req.transactionRequestType

        })



    }
    async moneyRequestValidateRes(res:MoneyRequestValidateResType):any{

        const header = res.header
        const body = res.body
        const validate =this.validate(header)
        if(validate !==null){
            return({
                withError:true,
                errorCode:validate,
                body:null
            })
        }
        return({
                fees: body.fees.map(element=>({
                        category:element.category,
                    feeAmount: {
                            currency:element.feeAmount.currency,
                        value:element.feeAmount.value

                    },
                        percentage:element.percentage,
                        type: element.type,
                        vatAmount: {
                            currency: element.vatAmount.currency,
                            value: element.vatAmount.value
                        }


                    }))
                ,
                receiverLogo: body.receiverLogo,
                receiverNameAr: body.receiverNameAr,
                receiverNameEn: body.receiverNameEn}

        )

    }


    async moneyRequestCreateReq(req:MoneyRequestCreateReqType):any{
        return({
            requestId: req.requestId
        })



    }
    async moneyRequestCreateRes(res:MoneyRequestCreateResType):any{

        const header = res.header
        const body = res.body
        const validate =this.validate(header)
        if(validate !==null){
            return({
                withError:true,
                errorCode:validate,
                body:null
            })
        }
        return({
                body: {
                    amount: {
                        currency: body.amount.currency,
                        value: body.amount.currency
                    },
                    receiveMobileNumber:body.receiveMobileNumber ,
                    requesterMobileNumber: body.requesterMobileNumber,
                    requesterTerminalId: body.requesterTerminalId,
                    requesterWalletNumber: body.requesterWalletNumber,
                    transactionDescription: body.transactionDescription,
                    transactionPurpose: body.transactionPurpose,
                    transactionRequestType: body.transactionRequestType
                }
            }
        )

    }
}
    export default moneyRequestMapping