import React, {useMemo} from 'react';
import useController from './controller';
import ScreenWithSuccess from 'src/v2/components/templates/screens/screenWithSuccess';

const DisputeSuccess: React.FC = () => {
  const {claimId, onDone} = useController();

  const messageLabel = useMemo(
    () => ({key: 'Dispute.Success.Description', params: {Value: claimId}}),
    [claimId]
  );

  const primaryButton = useMemo(
    () => ({
      label: {key: 'General.Done'},
      onPress: onDone,
    }),
    [onDone]
  );

  return (
    <ScreenWithSuccess
      titleLabel={{key: 'SuccessMsg.Title'}}
      messageLabel={messageLabel}
      primaryButton={primaryButton}
    />
  );
};

export default React.memo(DisputeSuccess);
