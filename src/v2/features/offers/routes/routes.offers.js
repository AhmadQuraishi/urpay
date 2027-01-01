// @flow
import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import OffersListing from '../screens/listing';
import OfferDetails from '../screens/details';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

const Stack = createStackNavigator();

export const OffersRoutes = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
      initialRouteName={PrivateRoutes.OFFERS.OFFERS_LISTING}>
      <Stack.Screen
        name={PrivateRoutes.OFFERS.OFFERS_LISTING}
        component={OffersListing}
      />
      <Stack.Screen
        name={PrivateRoutes.OFFERS.OFFER_DETAILS}
        component={OfferDetails}
      />
    </Stack.Navigator>
  );
};

export default OffersRoutes;

