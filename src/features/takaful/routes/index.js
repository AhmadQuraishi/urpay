//@flow
import * as React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import TakafulAddingDriverDetails from 'src/features/takaful/screens/addDriver';
import {TakafulSummary} from 'src/features/takaful/screens/confirmation';
import TakafulTutorial from 'src/features/takaful/screens/onboarding';
import TakafulOTP from 'src/features/takaful/screens/otp';
import TakafulPlanCustomization from 'src/features/takaful/screens/planCustomisation';
import TakafulPlans from 'src/features/takaful/screens/plans';
import TakafulPolicyForm from 'src/features/takaful/screens/policyForm';
import TakafulSuccess from 'src/features/takaful/screens/success';
import TakafulCoverage from 'src/features/takaful/screens/takafulCoverage';
import TakafulTerms from 'src/features/takaful/screens/terms';
import TakafulUploadImages from 'src/features/takaful/screens/uploadImages';
import AddImageScreen from 'src/features/takaful/screens/uploadImages/addImageScreen';
import PreviewImage from 'src/features/takaful/screens/uploadImages/previewImage';
import TakafulVehicleDetails from 'src/features/takaful/screens/vehicleDetails';
import TakafulVehicleForm from 'src/features/takaful/screens/vehicleForm';
import {PrivateRoutes} from 'src/routes/RoutesList';

const Stack = createNativeStackNavigator();
export const TakafulRoutes = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
      headerMode={'none'}
      initialRouteName={PrivateRoutes.TAKAFUL.PLANS}>
      <Stack.Screen
        name={PrivateRoutes.TAKAFUL.POLICY_FORM}
        component={TakafulPolicyForm}
      />
      <Stack.Screen
        name={PrivateRoutes.TAKAFUL.TUTORIAL}
        component={TakafulTutorial}
      />
      <Stack.Screen
        name={PrivateRoutes.TAKAFUL.VEHICLE_FORM}
        component={TakafulVehicleForm}
      />
      <Stack.Screen
        name={PrivateRoutes.TAKAFUL.SUMMARY}
        component={TakafulSummary}
      />
      <Stack.Screen
        name={PrivateRoutes.TAKAFUL.OTP}
        component={TakafulOTP}
      />
      <Stack.Screen
        name={PrivateRoutes.TAKAFUL.SUCCESS}
        component={TakafulSuccess}
        options={{
          gestureEnabled: false,
          headerLeft: () => null,
        }}
      />
      <Stack.Screen
        name={PrivateRoutes.TAKAFUL.ADDING_DRIVER_DETAILS}
        component={TakafulAddingDriverDetails}
      />
      <Stack.Screen
        name={PrivateRoutes.TAKAFUL.VEHICLE_DETAILS}
        component={TakafulVehicleDetails}
      />
      <Stack.Screen
        name={PrivateRoutes.TAKAFUL.PLANS}
        component={TakafulPlans}
      />
      <Stack.Screen
        name={PrivateRoutes.TAKAFUL.PLANS_CUSTOMIZATION}
        component={TakafulPlanCustomization}
      />
      <Stack.Screen
        name={PrivateRoutes.TAKAFUL.CAR_IMAGES}
        component={TakafulUploadImages}
      />
      <Stack.Screen
        name={PrivateRoutes.TAKAFUL.ADD_IMAGE}
        component={AddImageScreen}
      />
      <Stack.Screen
        name={PrivateRoutes.TAKAFUL.PREVIEW_IMAGE}
        component={PreviewImage}
      />
      <Stack.Screen
        name={PrivateRoutes.TAKAFUL.COVERAGE}
        component={TakafulCoverage}
      />
      <Stack.Screen
        name={PrivateRoutes.TAKAFUL.TERMS}
        component={TakafulTerms}
      />
    </Stack.Navigator>
  );
};
