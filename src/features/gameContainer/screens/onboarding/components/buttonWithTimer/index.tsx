import React, {useEffect, useState} from 'react';
import Button from 'src/components/ButtonV2';
import {ITimerButton} from 'src/features/gameContainer/interface/timerButton.interface';
import useController from './controller';

const ButtonWithTimer = ({
  isTermsAccepted,
  isGameStarted,
  setGameStarted,
  startGameAction,
}: ITimerButton) => {
  const {buttonLabel} = useController(setGameStarted);

  const checkDisableStatus = (): boolean => {
    if (isGameStarted) {
      return !isTermsAccepted;
    }
    return true;
  };

  return (
    <Button
      type="primary"
      label={buttonLabel}
      action={startGameAction}
      disabled={checkDisableStatus()}
    />
  );
};

export default ButtonWithTimer;
