import React from 'react';
import HoldAmounts from '../../../components/holdAmounts';
import useController from './controller';

const HoldAmountsSection = () => {
  const {isLoading, outgoingHolds, incomingHolds, navToHoldAmounts} =
    useController();

  if (outgoingHolds?.length === 0 && incomingHolds?.length === 0 && isLoading === false) return null;

  return (
    <HoldAmounts
      viewAllButton={navToHoldAmounts}
      skeleton={isLoading}
      data={{
        incomingHoldsData: incomingHolds,
        outgoingHoldsData: outgoingHolds,
      }}
    />
  );
};

export default React.memo(HoldAmountsSection);
