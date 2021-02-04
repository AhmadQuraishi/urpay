// @flow
import type {APIResponseType} from '../util/types';

export interface CardsInterface {
    getCardsDetails(req: GetCardsDetailsReqType): Promise<{ body: GetCardsDetailsResType } & APIResponseType>,

    getCardsListInquiry(req: GetCardsListInquiryReqType): Promise<{ body: GetCardsListInquiryResType } & APIResponseType>,

    //getCardFee(req: GetCardFeeReqType): Promise<{ body: GetCardFeeResType } & APIResponseType>,


}

export type GetCardsDetailsReqType = {
    cardId: string,
    customerCode?: string
}

export type GetCardsDetailsResType = {
    accountDetailsList: {
        accountDetails: {
            institutionCode: "string", accountNumber: "string",
            currency: {
                currCode: "string",
                alphaCode: "string"
            },
            accountTypeCode: "string",
            classId: 1,
            accountStatus: "string",
            vipFlag: "0",
            blockedAmount: 0,
            unclearCredit: 0,
            availableBalance: 0,
            availableBalanceToSpend: 0,
            creditLimit: 0,
            remainingCashLimit: 0,
            userData1: "string",
            userData2: "string",
            userData3: "string",
            userData: "string",
            userData5: "string"
        }
    }[],
    cardDetailsList:
        {
            cardDetails: {
                responseCardIdentifier: {
                    pan: "string",
                    maskedPan: "string",
                    vPan: "string",
                    seqno: 0
                },
                expiryDate: "2021-02-03",
                effectiveDate: "2021-02-03",
                cardStatus: "string",
                oldPlasticExpiryDate: "2021-02-03",
                oldPlasticCardStatus: "string",
                embossingName: "string",
                title: "string",
                firstName: "string",
                lastName: "string",
                additional: true,
                batchNumber: 0,
                serviceCode: "string",
                kinship: "string",
                dateOfBirth: "2021-02-03",
                lastActivity: "2021-02-03T11:19:22.185Z",
                lastStatusChangeDate: "2021-02-03",
                activationDate: "2021-02-03",
                dateLastIssued: "2021-02-03",
                PVV: "string",
                userData: "string",
                userData1: "string",
                userData2: "string",
                userData3: "string",
                userData4: "string",
                userData5: "string",
                memo: "string",
                cardAuthorizationParameters:
                    {
                        position: 0,
                        value: "string"
                    }[],
                l10NTitle: "string",
                l10NFirstName: "string",
                l10NLastName: "string"
            },
            cardPinDetailsList: {
                pinTries: 0,
                pinType: 1,
                dateSet: "2021-02-03",
                dateChanged: "2021-02-03"
            }[],
            cardProduct: {
                institutionCode: "string",
                productCode: "string",
                description: "string",
                bin: "string",
                deniedServices: [0],
                localeDescriptionsList:
                    {
                        locale: "string",
                        shortDescription: "string",
                        description: "string"
                    }[]

            }
        }[]
}

export type GetCardsListInquiryReqType = {
    consumerId: string
}
export type GetCardsListInquiryResType = {
    cardDetailsList:
        {
            cardDetails: {
                responseCardIdentifier: {
                    pan: "string",
                    maskedPan: "string",
                    vPan: "string",
                    seqno: 0
                },
                expiryDate: "2021-02-04",
                effectiveDate: "2021-02-04",
                cardStatus: "string",
                oldPlasticExpiryDate: "2021-02-04",
                oldPlasticCardStatus: "string",
                embossingName: "string",
                title: "string",
                firstName: "string",
                lastName: "string",
                additional: true,
                batchNumber: 0,
                serviceCode: "string",
                kinship: "string",
                dateOfBirth: "2021-02-04",
                lastActivity: "2021-02-04T12:10:26.072Z",
                lastStatusChangeDate: "2021-02-04",
                activationDate: "2021-02-04",
                dateLastIssued: "2021-02-04",
                PVV: "string",
                userData: "string",
                userData1: "string",
                userData2: "string",
                userData3: "string",
                userData4: "string",
                userData5: "string",
                memo: "string",
                cardAuthorizationParameters:
                    {
                        position: 0,
                        value: "string"
                    }[],
                l10NTitle: "string",
                l10NFirstName: "string",
                l10NLastName: "string"
            }
        }[]

}

export type GetCardFeeReqType = {

    cardProductCode: string,
    feeCode?:string,
    vpan?: string,

}

export type GetCardFeeResType = {

    responseCardIdentifier: {
        pan: "string",
        maskedPan: "string",
        vPan: "string",
        seqno: 0
    },
    applicableFeeList:
        {
            feeProfileCode: "string",
            feeProfileDescription: "string",
            feeOperation: {
                feeCode: 0,
                description: "string",
                cyclic: true
            },
            description: "string",
            cycleDetails: {
                code: "string",
                description: "string",
                cycleBase: 0,
                cycleMultiplier: 0,
                cycleStart: 0,
                cycleDay: 0,
                cycleMonth: 0
            },
            feeDateField: "string",
            feeAmount: 0,
            supplementaryFeeAmount: 0,
            additionalConditionList:
                {
                    conditionCode: "string",
                   conditionValue: "string"
                }[],
           feeOverrideList:
                {
                    description: "string",
                    enabled: true,
                    priority: 0,
                    overrideAmount: 0,
                    overrideSupplementaryAmount: 0,
                    startDate: "2021-02-04",
                    endDate: "2021-02-04",
                    applyToAll: true,
                    feeOverrideScopeList:
                        {
                            overrideScopeType: "string",
                            overrideValue: "string"
                        }[]
                }[]
        }[]


}
export type GetCardEmbossingInfoReqType = {

    customerCode?: string,
    vpan?:string,
    sequenceNumber?: number,
    expiryDate?: string,

}

export type GetCardEmbossingInfoResType = {

    track1: "string",
    track2: "string",
    track3: "string",
    emvTrack1: "string",
    emvTrack2: "string",
    clearPan: "string",
    pinBlock: "string",
    cvv: "string",
   cvv2: "string",
    iCvv: "string",
    pvv: "string"

}

