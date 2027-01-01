export type MusandDelegationMode = 'toMe' | 'fromMe';

export type DelegationDetailsRouteParams = {
  mode: MusandDelegationMode;
  delegationRequestId: string;
  showPendingRequestActions?: boolean;
};

export type DelegationParticipant = {
  id: string;
  name: string;
  image?: string;
  occupationName?: string;
  occupationNameEn?: string;
  payrollAmt: number;
  urpayUserFlag: boolean;
};

export type DelegationPayerInfo = {
  fullName: string;
  phone: string;
  image?: string;
};

export type DelegationDuration = {
  startLabel: string;
  endLabel: string;
};
