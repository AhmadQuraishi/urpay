import * as React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import { TravelINSStackParamList } from 'src/v2/features/travelINS/routes/types.ts';
import ScreenWithMultiSteps from 'src/v2/components/templates/screens/screenWithMultiSteps';
import TravelINSTripType from 'src/v2/features/travelINS/screens/tripType';
import TravelINSForm from 'src/v2/features/travelINS/screens/form';
import TravelINSTripDuration from 'src/v2/features/travelINS/screens/tripDuration';
import TravelINSPlans from 'src/v2/features/travelINS/screens/plans';
import TravelINSConfirmation from 'src/v2/features/travelINS/screens/confirmation';
import TravelINSOTP from 'src/v2/features/travelINS/screens/otp';
import TravelINSSuccess from 'src/v2/features/travelINS/screens/success';
import { TravelINSFlowContext, TravelINSFlowScreens } from './context';
import type {
  TravelINSFormValues,
  TravelINSTripDurationValues,
  TravelINSTripTypeValues,
} from './types';
import type { RatedProduct } from 'src/v2/features/travelINS/api/types';

const Stack = createNativeStackNavigator<TravelINSStackParamList>();

export const TravelINSRoutes = () => {
  const [tripType, setTripType] = React.useState<TravelINSTripTypeValues>({
    selectedArea: '1',
    type: 'OUTBOUND',
    area: 'worldwide',
  });
  const [formValues, setFormValues] =
    React.useState<TravelINSFormValues | null>(null);
  const [tripDuration, setTripDuration] =
    React.useState<TravelINSTripDurationValues>({
      selectedDuration: 'oneTrip',
      selectedTraveler: 'alone',
    });
  const [policyId, setPolicyId] = React.useState<string | null>(null);
  const [plans, setPlans] = React.useState<RatedProduct[]>([]);
  const [rateCode, setRateCode] = React.useState<string | undefined>();
  const [quote, setQuote] = React.useState<any>(null);

  const states = React.useMemo(
    () => ({
      tripType,
      setTripType,
      formValues,
      setFormValues,
      tripDuration,
      setTripDuration,
      policyId,
      setPolicyId,
      plans,
      setPlans,
      rateCode,
      setRateCode,
      quote,
      setQuote,
    }),
    [
      formValues,
      plans,
      policyId,
      quote,
      rateCode,
      setFormValues,
      setPlans,
      setPolicyId,
      setQuote,
      setRateCode,
      setTripDuration,
      setTripType,
      tripDuration,
      tripType,
    ]
  );

  return (
    <ScreenWithMultiSteps
      states={states}
      initialScreen={PrivateRoutes.TRAVEL_INS.TRIP_TYPE}
      screenNames={TravelINSFlowScreens}
      context={TravelINSFlowContext}
    >
      <Stack.Screen
        name={PrivateRoutes.TRAVEL_INS.TRIP_TYPE}
        component={TravelINSTripType}
      />
      <Stack.Screen
        name={PrivateRoutes.TRAVEL_INS.FORM}
        component={TravelINSForm}
      />
      <Stack.Screen
        name={PrivateRoutes.TRAVEL_INS.DURATION}
        component={TravelINSTripDuration}
      />
      <Stack.Screen
        name={PrivateRoutes.TRAVEL_INS.PLANS}
        component={TravelINSPlans}
      />
      <Stack.Screen
        name={PrivateRoutes.TRAVEL_INS.CONFIRMATION}
        component={TravelINSConfirmation}
      />
      <Stack.Screen
        name={PrivateRoutes.TRAVEL_INS.OTP}
        component={TravelINSOTP}
      />
      <Stack.Screen
        name={PrivateRoutes.TRAVEL_INS.SUCCESS}
        component={TravelINSSuccess}
      />
    </ScreenWithMultiSteps>
  );
};
