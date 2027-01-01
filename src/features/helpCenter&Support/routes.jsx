// @flow
import React from 'react';
import {HELP_CENTER_ROUTES} from './constants';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {
  HelpCenterDashboardScreen,
  FAQs,
  SupportTickets,
  ContactUs,
  ReopenTicket,
  CategorySelection,
  TicketDetails,
  RecommendationCenter,
  CreateSupportTicket,
  CreateLocalTransferTicket,
  CreateInternationalTransfer,
  CreateCardTicket,
  CreateWalletManagement,
  DataManagement,
  Fraud,
  TicketDataViewer,
  DigitalStoreHelpCenter,
  DigitalStoreItemSelection,
} from './screens';
import {Success} from './screens/success';

const StackNavigation = createNativeStackNavigator();

export const HelpCenter = () => {
  return (
    <StackNavigation.Navigator
      headerMode="none"
      initialRouteName={HELP_CENTER_ROUTES.HELP_CENTER_DASHBOARD}
      screenOptions={{headerShown: false}}>
      <StackNavigation.Screen
        name={HELP_CENTER_ROUTES.HELP_CENTER_DASHBOARD}
        component={HelpCenterDashboardScreen}
      />
      <StackNavigation.Screen name={HELP_CENTER_ROUTES.FAQs} component={FAQs} />

      <StackNavigation.Screen
        name={HELP_CENTER_ROUTES.CATEGORY_SELECTION}
        component={CategorySelection}
      />

      <StackNavigation.Screen
        name={HELP_CENTER_ROUTES.recommendationCenter}
        component={RecommendationCenter}
      />

      <StackNavigation.Screen
        name={HELP_CENTER_ROUTES.createTicket}
        component={CreateSupportTicket}
      />

      <StackNavigation.Screen
        name={HELP_CENTER_ROUTES.ticketLocalTransfer}
        component={CreateLocalTransferTicket}
      />
      <StackNavigation.Screen
        name={HELP_CENTER_ROUTES.internationalTicket}
        component={CreateInternationalTransfer}
      />
      <StackNavigation.Screen
        name={HELP_CENTER_ROUTES.ticketCard}
        component={CreateCardTicket}
      />
      <StackNavigation.Screen
        name={HELP_CENTER_ROUTES.ticketWallet}
        component={CreateWalletManagement}
      />
      <StackNavigation.Screen
        name={HELP_CENTER_ROUTES.ticketDigitalStore}
        component={DigitalStoreHelpCenter}
      />
      <StackNavigation.Screen
        name={HELP_CENTER_ROUTES.digitalStoreItemSelection}
        component={DigitalStoreItemSelection}
      />
      <StackNavigation.Screen
        name={HELP_CENTER_ROUTES.dataManagementTicket}
        component={DataManagement}
      />
      <StackNavigation.Screen
        name={HELP_CENTER_ROUTES.supportTickets}
        component={SupportTickets}
      />
      <StackNavigation.Screen
        name={HELP_CENTER_ROUTES.ticketDetails}
        component={TicketDetails}
      />
      <StackNavigation.Screen
        name={HELP_CENTER_ROUTES.fraud}
        component={Fraud}
      />
      <StackNavigation.Screen
        name={HELP_CENTER_ROUTES.success}
        component={Success}
      />
      <StackNavigation.Screen
        name={HELP_CENTER_ROUTES.contactUs}
        component={ContactUs}
      />
      <StackNavigation.Screen
        name={HELP_CENTER_ROUTES.reopenTicekt}
        component={ReopenTicket}
      />
      <StackNavigation.Screen
        name={HELP_CENTER_ROUTES.ticketDataViewer}
        component={TicketDataViewer}
      />
    </StackNavigation.Navigator>
  );
};
