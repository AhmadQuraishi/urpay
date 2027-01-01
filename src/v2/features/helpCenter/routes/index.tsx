// @flow
import React from 'react';
import { HELP_CENTER_ROUTES } from './constants';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HelpCenterDashboardScreen from '../screens/landing';
import CategorySelectionScreen from '../screens/complaintCategorySelection';
import CaseSelectionScreen from '../screens/caseSelection';
import RecommendationCenterScreen from '../screens/recommendationCenter';
import CardSelectionScreen from '../screens/cardSelection';
import ProductSelectionScreen from '../screens/productSelection';
import BeneficiarySelectionScreen from '../screens/beneficiarySelection';
import CreateTicketScreen from '../screens/createTicket';
import AutoCreateTicketScreen from '../screens/autoCreateTicket';
import ContactUsScreen from '../screens/contactUs';
import SuggestionsScreen from '../screens/suggestions';
import SuggestionsSuccessScreen from '../screens/suggestionsSuccess';
import TicketsHistoryScreen from '../screens/ticketsHistory';
import TicketDetailsScreen from '../screens/ticketDetails';
import ReopenTicketScreen from '../screens/reopenTicket';
import FAQsScreen from '../screens/faqs';
import HelpCenterSuccessScreen from '../screens/success';
import DataManagementScreen from '../screens/dataManagement';
import OrderSelectionScreen from '../screens/digitalStoreOrderSelection';
import ItemSelectionScreen from '../screens/digitalStoreItemSelection';

const StackNavigation = createNativeStackNavigator();

export const HelpCenter = () => {
  return (
    <StackNavigation.Navigator
      initialRouteName={HELP_CENTER_ROUTES.HELP_CENTER_DASHBOARD}
      screenOptions={{ headerShown: false }}
    >
      <StackNavigation.Screen
        name={HELP_CENTER_ROUTES.HELP_CENTER_DASHBOARD}
        component={HelpCenterDashboardScreen}
      />
      <StackNavigation.Screen
        name={HELP_CENTER_ROUTES.CATEGORY_SELECTION}
        component={CategorySelectionScreen}
      />
      <StackNavigation.Screen
        name={HELP_CENTER_ROUTES.CASE_SELECTION}
        component={CaseSelectionScreen}
      />
      <StackNavigation.Screen
        name={HELP_CENTER_ROUTES.recommendationCenter}
        component={RecommendationCenterScreen}
      />
      <StackNavigation.Screen
        name={HELP_CENTER_ROUTES.ticketCard}
        component={CardSelectionScreen}
      />
      <StackNavigation.Screen
        name={HELP_CENTER_ROUTES.productSelection}
        component={ProductSelectionScreen}
      />
      <StackNavigation.Screen
        name={HELP_CENTER_ROUTES.beneficiarySelection}
        component={BeneficiarySelectionScreen}
      />
      <StackNavigation.Screen
        name={HELP_CENTER_ROUTES.createTicket}
        component={CreateTicketScreen}
      />
      <StackNavigation.Screen
        name={HELP_CENTER_ROUTES.autoCreateTicket}
        component={AutoCreateTicketScreen}
      />
      <StackNavigation.Screen
        name={HELP_CENTER_ROUTES.ticketLocalTransfer}
        component={CreateTicketScreen}
      />
      <StackNavigation.Screen
        name={HELP_CENTER_ROUTES.contactUs}
        component={ContactUsScreen}
      />
      <StackNavigation.Screen
        name={HELP_CENTER_ROUTES.suggestions}
        component={SuggestionsScreen}
      />
      <StackNavigation.Screen
        name={HELP_CENTER_ROUTES.suggestionsSuccess}
        component={SuggestionsSuccessScreen}
      />
      <StackNavigation.Screen
        name={HELP_CENTER_ROUTES.TICKETS_HISTORY}
        component={TicketsHistoryScreen}
      />
      <StackNavigation.Screen
        name={HELP_CENTER_ROUTES.ticketDetails}
        component={TicketDetailsScreen}
      />
      <StackNavigation.Screen
        name={HELP_CENTER_ROUTES.reopenTicekt}
        component={ReopenTicketScreen}
      />
      <StackNavigation.Screen
        name={HELP_CENTER_ROUTES.FAQs}
        component={FAQsScreen}
      />
      <StackNavigation.Screen
        name={HELP_CENTER_ROUTES.success}
        component={HelpCenterSuccessScreen}
      />
      <StackNavigation.Screen
        name={HELP_CENTER_ROUTES.dataManagementTicket}
        component={DataManagementScreen}
      />
      <StackNavigation.Screen
        name={HELP_CENTER_ROUTES.ticketDigitalStore}
        component={OrderSelectionScreen}
      />
      <StackNavigation.Screen
        name={HELP_CENTER_ROUTES.digitalStoreItemSelection}
        component={ItemSelectionScreen}
      />
    </StackNavigation.Navigator>
  );
};
