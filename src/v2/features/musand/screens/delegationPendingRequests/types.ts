export type PendingRequestParticipant = {
  id: string;
  name: string;
  image?: string;
  urpayUserFlag?: boolean;
  occupationName?: string;
  occupationNameEn?: string;
  payrollAmt?: number;
};

export type PendingRequestCardRow = {
  id: string;
  fromName: string;
  fromImage?: string;
  phone?: string;
  delegatedOn: string;
  totalSalariesAmount: number;
  participants: PendingRequestParticipant[];
};
