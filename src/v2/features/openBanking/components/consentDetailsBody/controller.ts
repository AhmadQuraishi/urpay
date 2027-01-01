import type {ConsentDurationMode, IConsentDetailsBodyProps} from './types';

export const useController = ({
  variant,
  isHistory = false,
}: Pick<IConsentDetailsBodyProps, 'variant' | 'isHistory'>) => {
  const isApproval = variant === 'approval';
  // History only applies to an existing connection, never to a pending request.
  const isHistoryConsent = !isApproval && isHistory;

  const durationMode: ConsentDurationMode = isApproval
    ? 'request'
    : isHistoryConsent
    ? 'history'
    : 'timeline';

  return {
    // The approval screen already has its own title above the body.
    showSharedAccountTitle: !isApproval,
    // Approval shows everything up front so the user reviews it before
    // approving; connected service details keeps the cards collapsed.
    cardsDefaultExpanded: isApproval,
    dataPermissionsTitleKey: isHistoryConsent
      ? 'OB.Shared.Section2'
      : 'neopWallet&Vas.OpenBMain.Section2',
    durationMode,
    showPurpose: isApproval,
  };
};
