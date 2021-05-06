// @flow

export type TopupOptionsContextType = {
    paddingHorizontal: number,
    amt: string,
    showClose:boolean,
    leftButton:string,
    setLeftButton:(btn:String)=>void,
    setEnteredAmt: (amt: string)=>void,
    topupOptions: {
        selectedTopupOption: null | string,
        setSelectedTopupOption: (id: string) => void,
    },
};
