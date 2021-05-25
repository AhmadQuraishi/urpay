// @flow

import '';

type _cardPages = 'addNewCard' | 'addNewCardConfirm' | 'addNewCardResult';
export type Topup_CardsContextType = {
    close: ()=>void,
    cardManage: {
        validation: {
            validationData: {
                fees: number,
                vat: number,
                total: number,
            },
            setValidationData: ({ fees: number, vat: number, total: number })=>void,
        },
        cardPage: _cardPages,
        setCardPage: (page: _cardPages)=>void,
        Initiation: {
            InitiationData: {
                cardNetwork: string,
                cardNum: string,
                cardHolderName: string,
                cvv2: string,
                expiryDate: string,
                type: string,
                savedCardInfo: {
                    cardId: string,
                    cvv2: string,
                    maskedCardNumber: string
                },
                saveCardFlag?: string
            },
            setInitiationData: ({
                                    txnRequestType: string,
                                    amt: number,
                                    currency: string,
                                    cardNetwork: string,
                                    cardNum: string,
                                    cardHolderName: string,
                                    cvv2: string,
                                    expiryDate: string,
                                    displayNumber: string,
                                    type: string,
                                    savedCardInfo: {
                                        cardId: string,
                                        cvv2: string,
                                        maskedCardNumber
                                    },
                                    saveCardFlag?: string
                                })=>void
        }


    }

}
