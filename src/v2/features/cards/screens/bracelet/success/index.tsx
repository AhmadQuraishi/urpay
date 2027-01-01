import React from 'react';
import ScreenWithSuccess from 'src/v2/components/templates/screens/screenWithSuccess';
import useCardIssuanceSuccessController from '../../issuance/success/controller';
import {ISSUANCE_TYPE} from 'src/v2/features/cards/util/constants';

const BraceletIssuanceSuccess: React.FC = () => {
  const {onDonePress, onPressViewCard, issuanceType} =
    useCardIssuanceSuccessController();
  return (
    <ScreenWithSuccess
      titleLabel={{key: 'SuccessMsg.Title'}}
      messageLabel={
        issuanceType === ISSUANCE_TYPE.LINK_BRACELET
          ? {key: 'neopC&P.BraceAdded.SuccessMsg'}
          : {key: 'neopC&P.Delivery.Des'}
      }
      iconName="thumbUp"
      primaryButton={{label: {key: 'General.Done'}, onCustomPress: onDonePress}}
      secondaryButton={{
        label: {key: 'ViewBracelet.Button'},
        onPress: onPressViewCard,
      }}
    />
  );
};

export default React.memo(BraceletIssuanceSuccess);
