// @flow

export type TopupOptionsContextType = {
    paddingHorizontal: number,
    amt: string,
    setEnteredAmt: (amt: string)=>void,
    topupOptions: {
        selectedTopupOption: null | string,
        setSelectedTopupOption: (id: string) => void,
    },
};
