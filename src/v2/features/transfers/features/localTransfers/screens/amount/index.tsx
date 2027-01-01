import React, { useMemo } from 'react';
import { IScreenHeaderProps } from 'src/v2/components/molecules/screenHeader';
import { useController } from './useController';
import ScreenWithEnterAmount from 'src/v2/components/templates/screens/screenWithEnterAmount';
import { VALIDATION_MODE, LABEL_TYPE } from 'src/v2/components/templates/screens/screenWithEnterAmount/constants';

export default function AmountScreen() {
  const { handleSubmit, suggestedAmounts, transactionRequestTypeId } =
    useController();

  //handle localization
  const headerProps: IScreenHeaderProps = useMemo(() => {
    return {
      headerLabel: { key: 'neopLocal.Transfer.Title' },
      subTitleLabel: { key: 'neopLocal.Transfer.Hint3' },
      closeIndicator: 'BOTH',
    };
  }, []);

  return (
    <ScreenWithEnterAmount
      validationMode={VALIDATION_MODE.TRANSFER}
      headerProps={headerProps}
      suggestedAmounts={suggestedAmounts}
      consumptionType="OUTGOING"
      currencies={['SAR']}
      transactionRequestTypeId={transactionRequestTypeId}
      onSubmit={handleSubmit}
      lableType={LABEL_TYPE.LIMIT}
    />
  );
}
