import React, {useMemo} from 'react';
import ScreenWithEnterAmount from 'src/v2/components/templates/screens/screenWithEnterAmount';
import {VALIDATION_MODE, LABEL_TYPE} from 'src/v2/components/templates/screens/screenWithEnterAmount/constants';
import {IScreenHeaderProps} from 'src/v2/components/molecules/screenHeader';
import useController from './useController';

const EnterAmountScreen: React.FC = () => {
  const {handleSubmit,suggestedAmounts} = useController();

  const headerProps: IScreenHeaderProps = useMemo(() => {
    return {
      headerLabel: {key:"neopGifts.Cash.Title"},
      closeIndicator: 'POP',
    };
  }, []);

  return (
    <ScreenWithEnterAmount
      validationMode={VALIDATION_MODE.TRANSFER}
      headerProps={headerProps}
      consumptionType="OUTGOING"
      onSubmit={handleSubmit}
      lableType={LABEL_TYPE.BALANCE}
      suggestedAmounts={suggestedAmounts}
    />
  );
};

export default React.memo(EnterAmountScreen);
