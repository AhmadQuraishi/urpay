import * as React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import PremiumBenefits from 'src/v2/features/premium/screens/benefits';
import PremiumConfirmation from 'src/v2/features/premium/screens/confirmation';
import PremiumConfirmPin from 'src/v2/features/premium/screens/confirmPin';
import PremiumOTP from 'src/v2/features/premium/screens/otp';
import PremiumPlans from 'src/v2/features/premium/screens/plans';
import PremiumSetPin from 'src/v2/features/premium/screens/setPin';
import PremiumSettings from 'src/v2/features/premium/screens/settings';
import PremiumSuccess from 'src/v2/features/premium/screens/success';
import {PremiumStackParamList} from './types';
import {PrivateRoutes as PRV_Routes} from 'src/v2/routes/RoutesList';
import PremiumOnboarding from 'src/v2/features/premium/screens/onboarding';
import PremiumBenefitsFlat from 'src/v2/features/premium/screens/benefitsFlat';

const Stack = createNativeStackNavigator<PremiumStackParamList>();

export const PremiumRoutes = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
      initialRouteName={PRV_Routes.PREMIUM.PLANS}>
      <Stack.Screen
        name={PRV_Routes.PREMIUM.ONBOARDING}
        component={PremiumOnboarding}
      />
      <Stack.Screen name={PRV_Routes.PREMIUM.PLANS} component={PremiumPlans} />
      <Stack.Screen
        name={PRV_Routes.PREMIUM.CONFIRMATION}
        component={PremiumConfirmation}
      />
      <Stack.Screen
        name={PRV_Routes.PREMIUM.SETTINGS}
        component={PremiumSettings}
      />
      <Stack.Screen
        name={PRV_Routes.PREMIUM.BENEFITS}
        component={PremiumBenefits}
      />
      <Stack.Screen
        name={PRV_Routes.PREMIUM.BENEFITS_FLAT}
        component={PremiumBenefitsFlat}
      />
      <Stack.Screen
        name={PRV_Routes.PREMIUM.SET_PIN}
        component={PremiumSetPin}
      />
      <Stack.Screen
        name={PRV_Routes.PREMIUM.CONFIRM_PIN}
        component={PremiumConfirmPin}
      />
      <Stack.Screen name={PRV_Routes.PREMIUM.OTP} component={PremiumOTP} />
      <Stack.Screen
        name={PRV_Routes.PREMIUM.SUCCESS}
        component={PremiumSuccess}
        options={{gestureEnabled: false}}
      />
    </Stack.Navigator>
  );
};
