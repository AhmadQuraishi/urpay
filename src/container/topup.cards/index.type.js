// @flow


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
    }
}
