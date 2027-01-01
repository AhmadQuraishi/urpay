import {createContext} from 'react';
import {VerificationScreenNames, IVerificationStates} from '../types';
import {MultiStepFlowContextType} from 'src/v2/components/templates/screens/screenWithMultiSteps';

export const VerificationContext = createContext<MultiStepFlowContextType<
  VerificationScreenNames,
  IVerificationStates
> | null>(null);
