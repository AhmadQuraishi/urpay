import React from 'react';
import ScreenWithEnterAmount from 'src/v2/components/templates/screens/screenWithEnterAmount';
import {VALIDATION_MODE, LABEL_TYPE} from 'src/v2/components/templates/screens/screenWithEnterAmount/constants';
import useController from './useController';

const EnterAmountScreen: React.FC = () => {
  const {handleSubmit, suggestedAmounts, headerProps} = useController();

  return (
    <ScreenWithEnterAmount
      validationMode={VALIDATION_MODE.TRANSFER}
      headerProps={headerProps}
      consumptionType="INCOMING"
      onSubmit={handleSubmit}
      skipValidation={true}
      skipBalanceCheck={true}
      suggestedAmounts={suggestedAmounts}
    />
  );
};

export default React.memo(EnterAmountScreen);
