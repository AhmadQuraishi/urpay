import {
  createFlowContext,
  useMultiStepFlow,
} from 'src/v2/components/templates/screens/screenWithMultiSteps';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import type { TravelINSSharedState } from './types';

export const TravelINSFlowScreens = {
  TRIP_TYPE: PrivateRoutes.TRAVEL_INS.TRIP_TYPE,
  FORM: PrivateRoutes.TRAVEL_INS.FORM,
  DURATION: PrivateRoutes.TRAVEL_INS.DURATION,
  PLANS: PrivateRoutes.TRAVEL_INS.PLANS,
  CONFIRMATION: PrivateRoutes.TRAVEL_INS.CONFIRMATION,
  OTP: PrivateRoutes.TRAVEL_INS.OTP,
  SUCCESS: PrivateRoutes.TRAVEL_INS.SUCCESS,
} as const;

export const TravelINSFlowContext = createFlowContext<
  typeof TravelINSFlowScreens,
  TravelINSSharedState
>();

export const useTravelINSFlow = () => {
  const flow = useMultiStepFlow(TravelINSFlowContext);

  if (!flow) {
    throw new Error('Travel insurance screens must be inside their flow.');
  }

  return flow;
};
