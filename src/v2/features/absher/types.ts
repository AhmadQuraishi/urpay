export type AbsherSharedRouteParams = {
  isInRegistration?: boolean;
};

export type AbsherConsentRouteParams = AbsherSharedRouteParams & {
  onSuccess?: (skipped: boolean) => Promise<void> | void;
};

export type AbsherVerificationRouteParams = AbsherSharedRouteParams & {
  transactionId?: string;
  onSuccess?: (skipped: boolean) => Promise<void> | void;
};
