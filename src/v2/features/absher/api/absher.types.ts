export type InitiateAbsherReqType = {
  poiNumber: string;
};

export type InitiateAbsherResType = {
  transactionId: string;
};

export type RetrieveAbsherReqType = {
  transactionId: string;
};

export type RetrieveAbsherResType = {
  notificationStatus: 'ACCEPTED' | 'REJECTED' | 'PENDING' | 'EXPIRED';
  allowRefresh: boolean;
};

export type RefreshAbsherReqType = {
  transactionId: string;
};

export type RefreshAbsherResType = Record<string, never>;

