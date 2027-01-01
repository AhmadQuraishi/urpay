import {Dispatch, SetStateAction} from 'react';
import {IHowToPlay} from './gameConfig.interface';

export interface IOnboardingController {
  data: IHowToPlay;
  isTermsAccepted: boolean;
  setIsTermsAccepted: Dispatch<SetStateAction<boolean>>;
  isGameStarted: boolean;
  setGameStarted: Dispatch<SetStateAction<boolean>>;
  goBack: () => void;
  screenSize: any;
  startGameAction: () => void;
  isEligiable: boolean;
  isGameActive: boolean;
  backgroundImage: string;
}
