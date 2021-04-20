// @flow

export type TopupOptionsContextType = {
    amt: { current:  string },
    topupOptions: {
        selectedTopupOption: null | string,
        setSelectedTopupOption: (id: string) => void,
    },
};
