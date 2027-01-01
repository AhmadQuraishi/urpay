export type TopupContextType = {
    // Flow management
    flowType: 'APPLE_PAY' | 'CARD' | 'LOYALTY';
    setFlowType: (type: 'APPLE_PAY' | 'CARD' | 'LOYALTY') => void;

    // Amount management
    amount: number;
    setAmount: (amount: number) => void;

    // Points management
    points: number;
    setPoints: (points: number) => void;

    // Selected card
    selectedCardId: any | null;
    setSelectedCardId: (cardId: any | null) => void;

    cardInfo: CardInfoType | null;
    setCardInfo: (cardInfo: CardInfoType | null) => void;

    blanceLimit: number;
    setBlanceLimit: (blanceLimit: number) => void;

    route: string | undefined;
    setRoute: (route: string | undefined) => void;

    // Auto-topup configuration
    autoTopupConfig: any | null;
    setAutoTopupConfig: (config: any | null) => void;

    // Auto-topup details
    autoTopupDetails: any | null;
    setAutoTopupDetails: (details: any | null) => void;

    isAutoTopup: boolean;
    setIsAutoTopup: (isAutoTopup: boolean) => void;

    // Low Balance Alert
    lowBalanceLimit: number;
    setLowBalanceLimit: (limit: number) => void;
    lowBalanceAlertData: any | null;
    setLowBalanceAlertData: (data: any | null) => void;

    // Auto-topup amount range
    autoTopupAmountRange: any | null;
    setAutoTopupAmountRange: (range: any | null) => void;

    // Back to page
    backToPage: string | undefined;
    setBackToPage: (backToPage: string | undefined) => void;

    // Reset function
    resetTopupFlow: () => void;
};

export type CardInfoType = {
    cardNumber?: string;
    cardAlias?: string;
    cardHolderName?: string;
    cardId?: string;
    cvv2?: string;
    saveCardFlag?: string;
    isMitEnabled?: string;
    expiryDate?: string;
    isPrimary?: boolean;
};