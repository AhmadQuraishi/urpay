import React, {useMemo} from 'react';
import InfoModal from 'src/v2/components/templates/sheets/infoModal';
import {BUTTON_TYPES} from 'src/v2/components/atoms/button/constants';

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

const HowToGetRewardModal: React.FC<Props> = ({isOpen, onClose}) => {
  const primaryButton = useMemo(
    () => ({
      label: {key: 'GotIt.Button'},
      action: onClose,
      type: BUTTON_TYPES.PRIMARY_DEFAULT,
    }),
    [onClose]
  );

  return (
    <InfoModal
      sheetSize="S"
      isOpen={isOpen}
      onClose={onClose}
      titleLabel={{key: 'InteGame.Hint.Title'}}
      messageLabel={{key: 'InteGame.Hint.Description2'}}
      icon={{name: 'ExclamationMark'}}
      primaryButton={primaryButton}
    />
  );
};

export default React.memo(HowToGetRewardModal);
