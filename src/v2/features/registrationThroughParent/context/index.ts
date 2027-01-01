import {createContext} from 'react';
import {MultiStepFlowContextType} from 'src/v2/components/templates/screens/screenWithMultiSteps';
import {
  ParentRegistrationScreenNames,
  IParentRegistrationContextStates,
} from '../types';

/**
 * Shared context for the registration-through-parent multi-step flow.
 * Provides the flow navigation helpers (goToNext/goToScreen/...) plus the
 * shared `states` object (see IParentRegistrationContextStates).
 */
export const RegistrationThroughParentContext = createContext<MultiStepFlowContextType<
  ParentRegistrationScreenNames,
  IParentRegistrationContextStates
> | null>(null);
