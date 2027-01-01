export interface IMoneyRequestResponse {
  withError: boolean;
  body: {
    moneyRequests: IMoneyRequest[];
    moneyRequestsCount: number;
    totalAmountReceived?: number;
  };
}

export interface IMoneyRequest {
  id: string;
  amount: {
    currency: string;
    value: number;
  };
  receiverNameAr: string;
  receiverNameEn: string;
  requestDateAndTime: string; // ISO format date
  timeFormat: string; // e.g., "4:40 pm"
  receiverMobileNumber: string;
  requesterMobileNumber: string;
  requesterLogo: string;
  requesterNameAr: string;
  requesterNameEn: string;
  status: 'REQUESTED' | 'CANCELLED' | 'ACCEPTED' | 'REJECTED' | string; // Expand enum as needed
  type: 'RECEIVER';
}

export interface IMoneySentResponse {
  withError: boolean;
  body: {
    moneyRequests: IMoneySent[];
    moneyRequestsCount: number;
    totalAmountReceived?: number;
  };
}

export interface IMoneySent {
  id: string;
  amount: {
    currency: string;
    value: number;
  };
  receiverNameAr: string;
  receiverNameEn: string;
  requestDateAndTime: string; // ISO string (e.g., "2025-09-09T13:40:03.000Z")
  timeFormat: string; // e.g., "4:40 pm"
  receiverMobileNumber: string;
  requesterMobileNumber: string;
  requesterLogo: string;
  requesterNameAr: string;
  requesterNameEn: string;
  status: 'REQUESTED' | 'ACCEPTED' | 'REJECTED' | 'CANCELLED' | string;
  type: 'REQUESTER';
}

export interface IMoneyRequestsList {
  requests: {
    data: IMoneyRequest[];
    isDisabled: boolean;
  };
  sent: {
    data: IMoneySent[];
    isDisabled: boolean;
  };
}

export const REQUEST_TYPE = {
  REQUESTER: 'REQUESTER',
  RECEIVER: 'RECEIVER',
} as const;

export type RequestType = (typeof REQUEST_TYPE)[keyof typeof REQUEST_TYPE];
