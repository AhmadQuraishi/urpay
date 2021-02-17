//@flow

import type {APIResponseType} from '../util/types';

export interface MoneyRequestInterface {

    moneyRequestUpdate(req: MoneyRequestUpdateReqType): Promise<{ body: MoneyRequestUpdateResType } & APIResponseType>;

    moneyRequestListInquiry(req: MoneyRequestListInquiryReqType): Promise<{ body: MoneyRequestListInquiryResType } & APIResponseType>;

    moneyRequestDetailsInquiry(req: MoneyRequestDetailsInquiryReqType): Promise<{ body: MoneyRequestDetailsInquiryResType } & APIResponseType>;

    moneyRequestValidate(req: MoneyRequestValidateReqType): Promise<{ body: MoneyRequestValidateResType } & APIResponseType>;

    moneyRequestCreate(req: MoneyRequestCreateReqType): Promise<{ body: MoneyRequestCreateResType } & APIResponseType>;

    moneyRequestBulkCreate(req: MoneyRequestBulkReqType): Promise<{ body: MoneyRequestBulkResType } & APIResponseType>;

}


export type MoneyRequestUpdateReqType = {
    moneyRequestId: string,
    moneyRequestUpdateDetails: {
        action: string,
        receiverComments: string,
        sourceWalletNumber: number
    }
}


export type MoneyRequestUpdateResType = {
    requestStatus: string
}


export type MoneyRequestListInquiryReqType = {
    onlyPending: boolean,
    requesterTerminalId?: string,
    requestUserRole: string,
    limit: number,
    offset: number,
}
export type MoneyRequestListInquiryResType = {
    moneyRequests: Array<{
        title: string,
        data: {
            id: string,
            amount: {
                currency: string,
                value: number
            },
            receiverNameAr: string,
            receiverNameEn: string,
            requestDateAndTime: string,
            requesterNameAr: string,
            requesterNameEn: string,
            status: string
        }[]
    }>

}

export type MoneyRequestDetailsInquiryReqType = {
    moneyRequestId: string
}

export type MoneyRequestDetailsInquiryResType = {
    moneyRequest: {
        amount: {
            currency: string,
            value: number
        },
        receiverComments: string,
        receiverLogo: string,
        receiverMobileNumber: string,
        receiverNameAr: string,
        receiverNameEn: string,
        receiverWalletNumber: number,
        requestDateAndTime: string,
        requesterLogo: string,
        requesterMerchantId: number,
        requesterMobileNumber: string,
        requesterNameAr: string,
        requesterNameEn: string,
        requesterTerminalId: number,
        requesterWalletNumber: number,
        status: number,
        transactionDescription: number,
        transactionPurpose: number
    }
}

export type MoneyRequestValidateReqType = {
    amount: {
        currency: string,
        value: number
    },
    receiverMobileNumber: string,
    requesterMobileNumber: string,
    requesterTerminalId: number,
    requesterWalletNumber: number,
}

export type MoneyRequestValidateResType = {
    fees: {
        category: string,
        feeAmount: {
            currency: string,
            value: number
        },
        percentage: number,
        type: string,
        vatAmount: {
            currency: string,
            value: number
        }
    }[],
    receiverLogo: string,
    receiverNameAr: string,
    receiverNameEn: string
}
export type MoneyRequestCreateReqType = {
    amount: number,
    currency: string,
    receiverMobileNumber: string,
    requesterMobileNumber: string,
    requesterTerminalId: number,
    requesterWalletNumber: number,
    transactionDescription: string,
    transactionPurpose: string,
    transactionRequestType: string
}


export type MoneyRequestCreateResType = {
    requestId: string
}

export type MoneyRequestBulkReqType = {
    parentTransactionReferenceId: string,
    requesterMobileNumber: string,
    requesterWalletNumber: string,
    subMoneyRequests: {
        amount: {
            currency: string,
            value: number
        },
        receiverMobileNumber: string
    }[],
    transactionDescription: string,
    transactionPurpose: string,
    transactionRequestType: string
}

export type MoneyRequestBulkResType = {
    mobile: string, requestId: string, isSuccess: boolean
}[]
