import { createContext, useContext, useState, useCallback, useMemo } from "react";
import { LocalRechargeContextType } from "./types";
import type { SawaProviderType, SawaProductType } from "src/features/telecom/api/sawaRecharge.types";
import { normalizeSaudiMobileNumber } from "../utils/mobileNumber";

const LocalRechargeContext = createContext<LocalRechargeContextType | null>(null);

export const LocalRechargeContextProvider = ({ children }: { children: React.ReactNode }) => {
    const [provider, setProvider] = useState<SawaProviderType | null>(null);
    const [amount, setAmount] = useState<number | null>(null);
    const [product, setProduct] = useState<SawaProductType | null>(null);
    const [mobileNumber, setMobileNumberState] = useState<string | null>(null);
    const [rechargerName, setRechargerName] = useState<string | null>(null);
    const [executeData, setExecuteData] = useState<any | null>(null);
    const [isEditMode, setIsEditMode] = useState<boolean>(false);

    // Every entry point (manual entry, contacts, reorder) stores the same
    // local 05XXXXXXXX form, so screens can display it as-is.
    const setMobileNumber = useCallback((value: string | null) => {
        setMobileNumberState(value ? normalizeSaudiMobileNumber(value) : null);
    }, []);

    const resetFlow = useCallback(() => {
        setProvider(null);
        setAmount(null);
        setProduct(null);
        setMobileNumberState(null);
        setRechargerName(null);
        setExecuteData(null);
        setIsEditMode(false);
    }, []);

    const contextValue = useMemo<LocalRechargeContextType>(() => ({
        provider,
        setProvider,
        amount,
        setAmount,
        product,
        setProduct,
        mobileNumber,
        setMobileNumber,
        rechargerName,
        setRechargerName,
        executeData,
        setExecuteData,
        isEditMode,
        setIsEditMode,
        resetFlow,
    }), [
        provider,
        amount,
        product,
        mobileNumber,
        setMobileNumber,
        rechargerName,
        executeData,
        isEditMode,
        resetFlow,
    ]);

    return (
        <LocalRechargeContext.Provider value={contextValue}>
            {children}
        </LocalRechargeContext.Provider>
    );
};

export const useLocalRechargeContext = () => {
    const context = useContext(LocalRechargeContext);
    if (!context) {
        throw new Error('useLocalRechargeContext must be used within a LocalRechargeContextProvider');
    }
    return context;
};

