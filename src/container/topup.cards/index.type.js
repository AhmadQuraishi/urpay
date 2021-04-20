// @flow

export type Topup_CardsContextType = {
    close: ()=>void,
    cardManage: {
        isAddCardOpen: boolean,
        setIsAddCardOpen: (newState: boolean)=>void,
    }
}
