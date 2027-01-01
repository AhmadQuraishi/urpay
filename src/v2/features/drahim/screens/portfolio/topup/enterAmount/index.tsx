import React, { memo } from 'react';
import ScreenWithEnterAmount from 'src/v2/components/templates/screens/screenWithEnterAmount';
import {
  VALIDATION_MODE,
  LABEL_TYPE,
} from 'src/v2/components/templates/screens/screenWithEnterAmount/constants';
import useTopupAmountController from './controller';

const DrahimTopupAmount: React.FC = () => {
  const { suggestedAmounts, isValidating, onNext } = useTopupAmountController();

  return (
    <ScreenWithEnterAmount
      validationMode={VALIDATION_MODE.TRANSFER}
      lableType={LABEL_TYPE.BALANCE}
      headerProps={{
        closeIndicator: 'POP',
        headerLabel: {key:"neopWallet&Vas.TopUp.Header"},
        subTitleLabel:{key:"neopWallet&Vas.TopUp.Description"},
      }}
      suggestedAmounts={suggestedAmounts}
      buttonProps={{ loading: isValidating, disabled: isValidating }}
      onSubmit={onNext}
      currencies={['SAR']}
    />
  );
};

export default memo(DrahimTopupAmount);
