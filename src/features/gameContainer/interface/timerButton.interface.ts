import {Dispatch, SetStateAction} from 'react';

export interface ITimerButtonController {
  startDate: Date;
  endDate: Date;
  title: string;
  action: any;
}

export interface ITimerButton {
  setGameStarted: Dispatch<SetStateAction<boolean>>;
  isTermsAccepted: boolean;
  isGameStarted: boolean;
  startGameAction: any;
}
