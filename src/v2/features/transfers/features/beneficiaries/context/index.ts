import {createFlowContext} from 'src/v2/components/templates/screens/screenWithMultiSteps';
import { BeneficiaryScreens, IBeneficiaryState } from '../types';
 
 export const BeneficiaryContextFlow = createFlowContext<
  typeof BeneficiaryScreens,
   IBeneficiaryState
>();

export default BeneficiaryContextFlow;
