// @flow

export type TopupOptionsContextType = {
    amt: string,
    topupOptions: {
        selectedTopupOption: null | string,
        setSelectedTopupOption: (id: string) => void,
    },
};
