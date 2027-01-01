import React, { createContext, useContext, useState, useCallback, useMemo, ReactNode } from 'react';
import { FormConfig } from 'src/v2/components/organisms/formBuilder/types';

// Types for flow settings from Firebase
export interface FlowSettings {
    showRecommendation?: boolean;
    steps?: string[]; // Ordered list of steps e.g. ['card-selection', 'transaction-selection']
    attributesMapping?: Record<string, string>;
}

// Card details type
export interface CardDetails {
    userData?: number;
    responseCardIdentifier?: {
        maskedPan?: string;
        vPan?: string;
    };
    cardDesign?: string;
}

// Transaction data type
export interface TransactionData {
    id: string;
    title?: string;
    amount?: number;
    transactionDateAndTime?: string;
    [key: string]: any;
}

// Context state
interface FlowContextState {
    classificationCode: string;
    formConfig?: FormConfig;
    flow?: FlowSettings;
    cardDetails?: CardDetails;
    transactionData?: TransactionData;
    collectedData: Record<string, any>;
}

// Context actions
interface FlowContextActions {
    setClassificationCode: (code: string) => void;
    setFormConfig: (config: FormConfig) => void;
    setFlow: (flow: FlowSettings) => void;
    setCardDetails: (details: CardDetails) => void;
    setTransactionData: (data: TransactionData) => void;
    addCollectedData: (data: Record<string, any>) => void;
    clearFlow: () => void;
    getAttributeValue: (key: string) => any;
}

// Combined context type
type FlowContextType = FlowContextState & FlowContextActions;

// Initial state
const initialState: FlowContextState = {
    classificationCode: '',
    formConfig: undefined,
    flow: undefined,
    cardDetails: undefined,
    transactionData: undefined,
    collectedData: {},
};

// Create context
const FlowContext = createContext<FlowContextType | undefined>(undefined);

// Provider component
interface FlowProviderProps {
    children: ReactNode;
}

export const FlowProvider: React.FC<FlowProviderProps> = ({ children }) => {
    const [state, setState] = useState<FlowContextState>(initialState);

    const setClassificationCode = useCallback((code: string) => {
        setState(prev => ({ ...prev, classificationCode: code }));
    }, []);

    const setFormConfig = useCallback((config: FormConfig) => {
        setState(prev => ({ ...prev, formConfig: config }));
    }, []);

    const setFlow = useCallback((flow: FlowSettings) => {
        setState(prev => ({ ...prev, flow }));
    }, []);

    const setCardDetails = useCallback((details: CardDetails) => {
        setState(prev => ({ ...prev, cardDetails: details }));
    }, []);

    const setTransactionData = useCallback((data: TransactionData) => {
        setState(prev => ({ ...prev, transactionData: data }));
    }, []);

    const addCollectedData = useCallback((data: Record<string, any>) => {
        setState(prev => ({
            ...prev,
            collectedData: { ...prev.collectedData, ...data },
        }));
    }, []);

    const clearFlow = useCallback(() => {
        setState(initialState);
    }, []);

    // Helper to get attribute value from collected data or context
    // Supports $ prefix for accessing context data (e.g., $cardDetails.responseCardIdentifier.vPan)
    const getAttributeValue = useCallback((key: string): any => {
        if (key.startsWith('$')) {
            const path = key.substring(1).split('.');
            let value: any = state;

            for (const segment of path) {
                if (value && typeof value === 'object' && segment in value) {
                    value = value[segment];
                } else {
                    return undefined;
                }
            }
            return value;
        }
        return state.collectedData[key];
    }, [state]);

    const value = useMemo<FlowContextType>(() => ({
        ...state,
        setClassificationCode,
        setFormConfig,
        setFlow,
        setCardDetails,
        setTransactionData,
        addCollectedData,
        clearFlow,
        getAttributeValue,
    }), [
        state,
        setClassificationCode,
        setFormConfig,
        setFlow,
        setCardDetails,
        setTransactionData,
        addCollectedData,
        clearFlow,
        getAttributeValue,
    ]);

    return (
        <FlowContext.Provider value={value}>
            {children}
        </FlowContext.Provider>
    );
};

// Hook to use the flow context
export const useFlowContext = (): FlowContextType => {
    const context = useContext(FlowContext);
    if (!context) {
        throw new Error('useFlowContext must be used within a FlowProvider');
    }
    return context;
};

// Optional hook - returns undefined if not in provider (for optional usage)
export const useFlowContextOptional = (): FlowContextType | undefined => {
    return useContext(FlowContext);
};

export default FlowContext;
