import {createFlowContext} from 'src/v2/components/templates/screens/screenWithMultiSteps';
import {ScratchGameFlowState, ScratchGameScreenNames} from './types';

export const ScratchGameContext =
  createFlowContext<typeof ScratchGameScreenNames, ScratchGameFlowState>();
