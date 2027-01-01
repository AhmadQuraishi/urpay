import {Dispatch, SetStateAction} from 'react';

export interface ITermsProps {
  setIsTermsAccepted: Dispatch<SetStateAction<boolean>>;
}

export interface ITermsController {
  onFullNameChecked: () => void;
  onTermsChecked: () => void;
  openLink: () => void;
  termsOption: boolean;
  allowFullName: boolean;
}
