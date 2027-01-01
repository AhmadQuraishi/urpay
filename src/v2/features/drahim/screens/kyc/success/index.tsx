import React, { useMemo } from 'react';
import ScreenWithSuccess from '../../../../../components/templates/screens/screenWithSuccess';
import useSuccessController from './controller';

const DrahimSuccess: React.FC = () => {
  const { handleDone, isUnderReview } = useSuccessController();

  const primaryButton = useMemo(
    () => ({
      label: { key: 'General.Done' },
      onCustomPress: handleDone,
    }),
    [handleDone]
  );

  return (
    <ScreenWithSuccess
      titleLabel={{ key: 'MutualFundSubmtt.SuccessTitle' }}
      messageLabel={isUnderReview ? { key: 'MutualFundSubmtt.SuccessMsg' } : undefined}
      primaryButton={primaryButton}
    />
  );
};

export default React.memo(DrahimSuccess);
