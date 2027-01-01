import {useCallback, useState} from 'react';
import type {ConsentDetails} from '../../types';

export type ConsentApprovalControllerParams = {
  data: ConsentDetails | null;
  onApprove: () => void;
  onReject: () => void;
};

// This screen is rendered inline by consentTerms (not independently routed) — same as the
// legacy Consent.tsx / FirstStepConsent, which was always rendered by ConsentTermsScreen —
// so the controller takes params directly rather than reading them via useRoute().
export const useController = ({
  data,
  onApprove,
  onReject,
}: ConsentApprovalControllerParams) => {
  const [isRejectVisible, setIsRejectVisible] = useState(false);

  const providerName = data?.ttpName ?? '';

  const approveConsent = useCallback(() => {
    onApprove();
  }, [onApprove]);

  const openRejectConfirm = useCallback(() => {
    setIsRejectVisible(true);
  }, []);

  const closeRejectConfirm = useCallback(() => {
    setIsRejectVisible(false);
  }, []);

  const confirmReject = useCallback(() => {
    setIsRejectVisible(false);
    onReject();
  }, [onReject]);

  return {
    providerName,
    isRejectVisible,
    approveConsent,
    openRejectConfirm,
    closeRejectConfirm,
    confirmReject,
  };
};
