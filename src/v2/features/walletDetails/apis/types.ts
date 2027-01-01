export interface Amount {
  value: number;
  currency: string;
}

export interface PendingHoldTransaction {
  transactionRequestId: string;
  transactionRequestType: string;
  transactionRequestReason: string;
  amount: Amount;
}
export interface OutgoingTransactionsBody {
  count: number;
  pendingHoldTransactions: PendingHoldTransaction[];
}

export interface OutgoingTransactionsResponse {
  withError: boolean;
  body: OutgoingTransactionsBody;
}

export interface OutgoingSummaryResponse {
  body: {
    totalDueAmount: number;
    totalUnsettledAmount: number;
  };
  withError: boolean;
}

export interface OutgoingSummaryResponse {
  body: OutgoingSummaryResponseBody;
  withError: boolean;
}

export interface OutgoingSummaryResponseBody {
  totalDueAmount: number;
  totalUnsettledAmount: number;
}

export interface HoldCreditWallet {
  walletAvailableBalance: number;
  walletCurrentBalance: number;
}

export interface HoldCreditTransaction {
  transactionType: string;
  transactionDate: string;
  transactionAmount: Amount;
  holdAmount: Amount;
  counterpartPartyNameEn: string;
  counterpartPartyNameAr: string;
  lockType: string;
}

export interface HoldCreditResponse {
  holdCreditWallet: HoldCreditWallet;
  count: number;
  holdCreditTransactions: HoldCreditTransaction[];
}

export interface IncomingTransactionsResponse {
  body: HoldCreditResponse;
  withError: boolean;
}

export type Month =
  | 'JAN'
  | 'FEB'
  | 'MAR'
  | 'APR'
  | 'MAY'
  | 'JUN'
  | 'JUL'
  | 'AUG'
  | 'SEP'
  | 'OCT'
  | 'NOV'
  | 'DEC';

export type MonthlyCashback = Partial<Record<Month, number>>;
export type YearlyCashback = Record<string, MonthlyCashback>;

export interface CashbackBody {
  monthlyCashback: YearlyCashback;
  totalCashbackAmount: number;
}

export interface CashbackApi {
  withError: boolean;
  body: CashbackBody;
}

export type CashbackResponse = [string, CashbackApi];
