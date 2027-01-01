// Main flow component
 
// Export types
export type {
  IBeneficiaryState,
  IBeneficiaryRefreshStates,
  IBeneficiaryContextStates,
} from './types';

export {BeneficiaryScreens} from './types';

export {BeneficiaryContextFlow} from './context';

export {useMultiStepFlow} from 'src/v2/components/templates/screens/screenWithMultiSteps/useMultiStepFlow';

export {default as AddBeneficiary} from './screens/local/addBeneficiary';
export {default as AddBeneficiaryConfirmScreen} from './screens/local/addBeneficiary/confirmScreen';
export {default as AddBeneficiaryOTPScreen} from './screens/local/addBeneficiary/OTP';
export {default as AddBeneficiaryIVRScreen} from './screens/local/addBeneficiary/IVR';
