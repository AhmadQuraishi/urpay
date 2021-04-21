// @flow

export type TopupOptionsContextType = {
    paddingHorizontal: number,
    amt: { current: string },
    topupOptions: {
        selectedTopupOption: null | string,
        setSelectedTopupOption: (id: string) => void,
    },
};
