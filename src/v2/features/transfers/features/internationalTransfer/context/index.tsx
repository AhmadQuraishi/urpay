import {createFlowContext} from 'src/v2/components/templates/screens/screenWithMultiSteps';
import {
  InternationalTransferScreenNames,
  IInternationalTransferStates,
} from '../types';

export const InternationalTransferContext = createFlowContext<
  InternationalTransferScreenNames,
  IInternationalTransferStates
>();

// Export the hook from the hook file
export {useInternationalTransferContext} from './useInternationalTransferContext';
