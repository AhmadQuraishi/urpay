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
            institutionCode:string, accountNumber: string,
            currency: {
                currCode: string,
                alphaCode: string
            },
            accountTypeCode:string,
            classId:number,
            accountStatus: string,
            vipFlag: number,
            blockedAmount:number,
            unclearCredit: number,
            availableBalance: number,
            availableBalanceToSpend: number,
            creditLimit: number,
            remainingCashLimit: number,
            userData1: string,
            userData2: string,
            userData3:string,
            userData: string,
            userData5: string
        }
    }[],
    cardDetailsList:
        {
            cardDetails: {
                responseCardIdentifier: {
                    pan: string,
                    maskedPan:string,
                    vPan:string,
                    seqno: number
                },
                expiryDate: "2021-02-03",
                effectiveDate: "2021-02-03",
                cardStatus: string,
                oldPlasticExpiryDate: "2021-02-03",
                oldPlasticCardStatus:string,
                embossingName:string,
                title: string,
                firstName: string,
                lastName: string,
                additional: boolean,
                batchNumber: 0,
                serviceCode: string,
                kinship: string,
                dateOfBirth: "2021-02-03",
                lastActivity: "2021-02-03T11:19:22.185Z",
                lastStatusChangeDate: "2021-02-03",
                activationDate: "2021-02-03",
                dateLastIssued: "2021-02-03",
                PVV: string,
                userData: string,
                userData1: string,
                userData2: string,
                userData3:string,
                userData4: string,
                userData5: string,
                memo: string,
                cardAuthorizationParameters:
                    {
                        position:number,
                        value: string
                    }[],
                l10NTitle: string,
                l10NFirstName: string,
                l10NLastName: string
            },
            cardPinDetailsList: {
                pinTries:number,
                pinType: number,
                dateSet: "2021-02-03",
                dateChanged: "2021-02-03"
            }[],
            cardProduct: {
                institutionCode: string,
                productCode: string,
                description: string,
                bin: string,
                deniedServices: [number],
                localeDescriptionsList:
                    {
                        locale: string,
                        shortDescription: string,
                        description: string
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
                    pan: string,
                    maskedPan: string,
                    vPan: string,
                    seqno: number
                },
                expiryDate: "2021-02-04",
                effectiveDate: "2021-02-04",
                cardStatus: string,
                oldPlasticExpiryDate: "2021-02-04",
                oldPlasticCardStatus: string,
                embossingName: string,
                title: string,
                firstName: string,
                lastName: string,
                additional: true,
                batchNumber: number,
                serviceCode: string,
                kinship: "string",
                dateOfBirth: "2021-02-04",
                lastActivity: "2021-02-04T12:10:26.072Z",
                lastStatusChangeDate: "2021-02-04",
                activationDate: "2021-02-04",
                dateLastIssued: "2021-02-04",
                PVV: string,
                userData:string,
                userData1: string,
                userData2: string,
                userData3: string,
                userData4: string,
                userData5: string,
                memo: string,
                cardAuthorizationParameters:
                    {
                        position: number,
                        value: string
                    }[],
                l10NTitle: string,
                l10NFirstName: string,
                l10NLastName: string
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
        pan: string,
        maskedPan: string,
        vPan: string,
        seqno: number
    },
    applicableFeeList:
        {
            feeProfileCode: string,
            feeProfileDescription: string,
            feeOperation: {
                feeCode:number,
                description: string,
                cyclic: true
            },
            description: string,
            cycleDetails: {
                code: string,
                description: string,
                cycleBase: number,
                cycleMultiplier: number,
                cycleStart: number,
                cycleDay: number,
                cycleMonth: number
            },
            feeDateField: string,
            feeAmount: number,
            supplementaryFeeAmount: number,
            additionalConditionList:
                {
                    conditionCode: string,
                   conditionValue: string
                }[],
           feeOverrideList:
                {
                    description: string,
                    enabled: boolean,
                    priority: number,
                    overrideAmount: number,
                    overrideSupplementaryAmount: number,
                    startDate: string,//date
                    endDate: string,//date
                    applyToAll: boolean,
                    feeOverrideScopeList:
                        {
                            overrideScopeType: string,
                            overrideValue: string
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

    track1: string,
    track2: string,
    track3: string,
    emvTrack1: string,
    emvTrack2: string,
    clearPan: string,
    pinBlock: string,
    cvv: string,
   cvv2: string,
    iCvv: string,
    pvv: string

}
export type CardManageReqType = {
    action: number,
    institutionCode: string,
    vPan: string,
    customerCode: string
}


export type CardManageResType = {

    customerDetails: {
        customerCode: string,
        idNumber: string,
        typeId: 0,
        preferredLanguage: string,
        externalCustomerCode: string,
        title: string,
        firstName: string,
        lastName:string,
        dateOfBirth: string,//date
        userData1: string,
        userData2: string,
        userData3: string,
        userData4: string,
        customerSegment: string
    },
    accountDetailsList:
        {
            institutionCode: string,
            accountNumber: string,
            currency: {
                currCode: string,
                alphaCode: string
            },
            accountTypeCode: string,
            classId: number,
            accountStatus: string,
            vipFlag: string,
            blockedAmount: number,
            unclearCredit: number,
            availableBalance: number,
            availableBalanceToSpend: number,
            creditLimit: number,
            remainingCashLimit:number,
            userData1: string,
            userData2: string,
            userData3: string,
            userData4: string,
            userData5: string
        }[],
    cardDetailsList:
        {
            cardDetails: {
                responseCardIdentifier: {
                    maskedPan: string,
                    vPan: string,
                    seqno: number
                },
                expiryDate:string,//date
                effectiveDate: string,//date
                cardStatus: string,
                oldPlasticExpiryDate: string,//date
                oldPlasticCardStatus: string,
                embossingName: string,
                title: string,
                firstName: string,
                lastName: string,
                additional: boolean,
                batchNumber: number,
                serviceCode:string,
                kinship: string,
                dateOfBirth: string,//date
                lastActivity: string,//date
                lastStatusChangeDate: string,//date
                activationDate: string,//date
                dateLastIssued: string,//date
                PVV: string,
                userData: string,
                userData1: string,
                userData2: string,
                userData3: string,
                userData4: string,
                userData5: string,
                memo:string,
                cardAuthorizationParameters:
                    {
                        position: number,
                        value: string
                    }[],
                l10NTitle: string,
                l10NFirstName: string,
                l10NLastName: string
            },
           cardProduct: {
                institutionCode: string,
                productCode: string,
                description: string,
                bin: string,
                deniedServices: number[],
                localeDescriptionsList:
                    {
                        locale: string,
                        shortDescription: string,
                        description: string
                    }[]
           }
        }[]
}
