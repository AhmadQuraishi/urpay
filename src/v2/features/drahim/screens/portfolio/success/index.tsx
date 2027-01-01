import React, { useMemo } from 'react';
import ScreenWithSuccess from '../../../../../components/templates/screens/screenWithSuccess';
import usePortfolioSuccessController from './controller';

const DrahimPortfolioSuccess: React.FC = () => {
  const { handleDone } = usePortfolioSuccessController();

  const primaryButton = useMemo(
    () => ({
      label: { key: 'Done.Button' },
      onCustomPress: handleDone,
    }),
    [handleDone]
  );

  return <ScreenWithSuccess titleLabel={{ key: 'PortfolioCreated.SuccessTitle' }} primaryButton={primaryButton} />;
};

export default React.memo(DrahimPortfolioSuccess);
