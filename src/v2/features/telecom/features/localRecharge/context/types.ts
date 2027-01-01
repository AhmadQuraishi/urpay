import type { SawaProviderType, SawaProductType } from "src/features/telecom/api/sawaRecharge.types";

export interface LocalRechargeContextType {
    // Provider information
    provider: SawaProviderType | null;
    setProvider: (provider: SawaProviderType | null) => void;

    // Amount information
    amount: number | null;
    setAmount: (amount: number | null) => void;

    // Product information
    product: SawaProductType | null;
    setProduct: (product: SawaProductType | null) => void;

    // Mobile number information
    mobileNumber: string | null;
    setMobileNumber: (mobileNumber: string | null) => void;

    // Contact information (if selected from contacts)
    rechargerName: string | null;
    setRechargerName: (rechargerName: string | null) => void;

    // API response data
    executeData: any | null;
    setExecuteData: (executeData: any | null) => void;

    // Edit mode flag (for reorder edit flow)
    isEditMode: boolean;
    setIsEditMode: (isEditMode: boolean) => void;

    // Reset function to clear all state
    resetFlow: () => void;
}

