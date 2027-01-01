import React from 'react';
import useController from './controller';
import ScreenWithEnterAmount from 'src/v2/components/templates/screens/screenWithEnterAmount';
import {VALIDATION_MODE, LABEL_TYPE} from 'src/v2/components/templates/screens/screenWithEnterAmount/constants';
import {Util} from 'urpay/utils/index';

const AutoTopupAmount = () => {
  const {navToTopUpDetails} = useController();
  const amountSuggestions = Util.RemoteConfig.getGeneralConfig();

  return (
    <ScreenWithEnterAmount
      validationMode={VALIDATION_MODE.TRANSFER}
      lableType={LABEL_TYPE.BALANCE}
      headerProps={{
        closeIndicator: 'POP',
        headerLabel: {
          key: '',
        },
        subTitleLabel: {
          key: '',
        },
      }}
      suggestedAmounts={amountSuggestions?.topupSuggestions}
      onSubmit={navToTopUpDetails}
    />
  );
};

export default React.memo(AutoTopupAmount);
