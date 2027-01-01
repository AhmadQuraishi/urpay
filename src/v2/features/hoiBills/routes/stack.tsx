import React from 'react';

import {createNativeStackNavigator} from '@react-navigation/native-stack';

import HOIBillsConfirmation from 'src/v2/features/hoiBills/screens/confirmation';
import HOIBillsCountry from 'src/v2/features/hoiBills/screens/country';
import HOIBillsForm from 'src/v2/features/hoiBills/screens/form';
import HOIBillsOTP from 'src/v2/features/hoiBills/screens/otp';
import HOIBillsProducts from 'src/v2/features/hoiBills/screens/products';
import HOIBillsProviders from 'src/v2/features/hoiBills/screens/providers';
import HOIBillsSuccess from 'src/v2/features/hoiBills/screens/success';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

import {HOIBillsStackParamList} from './types';

const Stack = createNativeStackNavigator<HOIBillsStackParamList>();

export const HOIBillsRoutes = () => {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen
        name={PrivateRoutes.HOI_BILLS.COUNTRY}
        component={HOIBillsCountry}
      />
      <Stack.Screen
        name={PrivateRoutes.HOI_BILLS.PROVIDERS}
        component={HOIBillsProviders}
      />
      <Stack.Screen
        name={PrivateRoutes.HOI_BILLS.PRODUCTS}
        component={HOIBillsProducts}
      />
      <Stack.Screen
        name={PrivateRoutes.HOI_BILLS.FORM}
        component={HOIBillsForm}
      />
      <Stack.Screen
        name={PrivateRoutes.HOI_BILLS.CONFIRMATION}
        component={HOIBillsConfirmation}
      />
      <Stack.Screen
        name={PrivateRoutes.HOI_BILLS.OTP}
        component={HOIBillsOTP}
      />
      <Stack.Screen
        name={PrivateRoutes.HOI_BILLS.SUCCESS}
        component={HOIBillsSuccess}
        options={{gestureEnabled: false}}
      />
    </Stack.Navigator>
  );
};
