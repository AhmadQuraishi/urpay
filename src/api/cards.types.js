// @flow
import type {APIResponseType} from '../util/types';

export interface CardsInterface {
    getCardsDetails(req: GetCardsDetailsReqType): Promise<{ body: GetCardsDetailsResType } & APIResponseType>,

    getCardFee(req: GetCardFeeReqType): Promise<{ body: GetCardFeeResType } & APIResponseType>,

    cardTopUpRequestCreate(req: GetConsumerProfileDisplayDetailsReqType): Promise<{ body: GetConsumerProfileDisplayDetailsResType } & APIResponseType>,

   ,
}

export type GetCardsDetailsReqType = {
    cardId: string
}

export type GetCardsDetailsResType = {

    accountDetailsList:{accountDetails: {institutionCode: "string",accountNumber: "string",
                currency: {
                    CurrCode: "string",
                    AlphaCode: "string"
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
                deniedServices: [
                    0
                ],
                localeDescriptionsList:
                    {
                        locale: "string",
                        shortDescription: "string",
                        description: "string"
                    }[]

            }
        }[]
}

export type GetCardFeeReqType = {

}

export type GetCardFeeResType = {

}

