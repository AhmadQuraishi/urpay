/**
 * Hook-related types
 */

import {IInternationalTransferStates} from './context';
import {MultiStepFlowContextType} from 'src/v2/components/templates/screens/screenWithMultiSteps';
import {InternationalTransferScreenNames} from './screens';

/**
 * Context type for hooks
 */
export type IInternationalTransferContext = MultiStepFlowContextType<
  InternationalTransferScreenNames,
  IInternationalTransferStates
>;

/**
 * Base hook props interface
 */
export interface IBaseHookProps {
  context: IInternationalTransferContext;
}
