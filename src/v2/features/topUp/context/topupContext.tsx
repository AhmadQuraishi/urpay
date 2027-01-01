import { createContext, useContext, useState, useCallback, useMemo } from "react";
import { CardInfoType, TopupContextType } from "./types";

const TopupContext = createContext<TopupContextType | null>(null);

export const TopupContextProvider = ({ children }: { children: React.ReactNode }) => {
    
    // Flow management state
    const [flowType, setFlowType] = useState<'APPLE_PAY' | 'CARD' | 'LOYALTY'>('CARD');
    
    // Amount management state
    const [amount, setAmount] = useState<number>(0);
    
    const [selectedCardId, setSelectedCardId] = useState<any | null>(null);
    
    const [points, setPoints] = useState<number>(0);

    const [cardInfo, setCardInfo] = useState<CardInfoType | null>(null);

    const [blanceLimit, setBlanceLimit] = useState<number>(0);

    const [route, setRoute] = useState<string>();

    const [autoTopupConfig, setAutoTopupConfig] = useState<any | null>(null);

    const [autoTopupDetails, setAutoTopupDetails] = useState<any | null>(null);
    const [isAutoTopup, setIsAutoTopup] = useState<boolean>(false);
    
    // Low Balance Alert state
    const [lowBalanceLimit, setLowBalanceLimit] = useState<number>(0);
    const [lowBalanceAlertData, setLowBalanceAlertData] = useState<any | null>(null);
    const [autoTopupAmountRange, setAutoTopupAmountRange] = useState<any | null>(null);

    const [backToPage, setBackToPage] = useState<string | undefined>(undefined);
    // Reset function to clear all state
    const resetTopupFlow = useCallback(() => {
        setFlowType('CARD');
        setAmount(0);
        setPoints(0);
        setCardInfo(null);
        setSelectedCardId(null);
        setBlanceLimit(0);
        setRoute(undefined);
        setAutoTopupConfig(null);
        setAutoTopupDetails(null);
        setIsAutoTopup(false);
        setLowBalanceLimit(0);
        setLowBalanceAlertData(null);
        setAutoTopupAmountRange(null);
    }, []);

    // Context value
    const contextValue = useMemo<TopupContextType>(() => ({
        // Flow management
        flowType,
        setFlowType,
        
        // Amount management
        amount,
        setAmount,

        // Points management
        points,
        setPoints,

        // Selected card
        selectedCardId,
        setSelectedCardId,

        // Card info
        cardInfo,
        setCardInfo,

        blanceLimit,
        setBlanceLimit,
        route,
        setRoute,
        autoTopupConfig,
        setAutoTopupConfig,
        autoTopupDetails,
        setAutoTopupDetails,
        isAutoTopup,
        setIsAutoTopup,
        // Low Balance Alert
        lowBalanceLimit,
        setLowBalanceLimit,
        lowBalanceAlertData,
        setLowBalanceAlertData,
        autoTopupAmountRange,
        setAutoTopupAmountRange,
        backToPage,
        setBackToPage,
        // Reset function
        resetTopupFlow,
    }), [
        flowType,
        amount,
        setAmount,
        selectedCardId,
        setSelectedCardId,
        resetTopupFlow,
        points,
        setPoints,
        cardInfo,
        setCardInfo,
        blanceLimit,
        setBlanceLimit,
        route,
        setRoute,
        autoTopupConfig,
        setAutoTopupConfig,
        autoTopupDetails,
        setAutoTopupDetails,
        isAutoTopup,
        setIsAutoTopup,
        lowBalanceLimit,
        setLowBalanceLimit,
        lowBalanceAlertData,
        setLowBalanceAlertData,
        backToPage,
        setBackToPage,
    ]);

    return (
        <TopupContext.Provider value={contextValue}>
            {children}
        </TopupContext.Provider>
    );
};

export const useTopupContext = () => {
    const context = useContext(TopupContext);
    if (!context) {
        throw new Error('useTopupContext must be used within a TopupContextProvider');
    }
    return context;
};

