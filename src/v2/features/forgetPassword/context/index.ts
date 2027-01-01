import {createFlowContext} from 'src/v2/components/templates/screens/screenWithMultiSteps';
import {ForgetPasswordScreens, IForgetPasswordState} from '../types';

// Create the context for forget password flow
export const ForgetPasswordContext = createFlowContext<
  typeof ForgetPasswordScreens,
  IForgetPasswordState
>();
