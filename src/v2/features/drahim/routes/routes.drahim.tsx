import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { PrivateRoutes } from '../../../routes/RoutesList';
import { CreationContextProvider } from '../screens/kyc/context/creationContext';
import DrahimLanding from '../screens/landing';
import DrahimWelcome from '../screens/welcome';
import DrahimPersonalInformation from '../screens/kyc/personalInformation';
import DrahimPersonalInfoQuestions from '../screens/kyc/personalInfoQuestions';
import DrahimEmploymentInfo from '../screens/kyc/employmentInfo';
import DrahimIncomeAndWealthInfo from '../screens/kyc/incomeAndWealthInfo';
import DrahimInvestmentInfo from '../screens/kyc/investmentInfo';
import DrahimVerification from '../screens/kyc/otp';
import DrahimConfirmation from '../screens/kyc/confirmation';
import DrahimSuccess from '../screens/kyc/success';
import DrahimRejected from '../screens/kyc/rejected';
import DrahimSelectPortfolio from '../screens/portfolio/selectPortfolio';
import DrahimPortfolioDetails from '../screens/portfolio/portfolioDetails';
import DrahimPortfolioSuccess from '../screens/portfolio/success';
import DrahimMainProfile from '../screens/portfolio/mainProfile';
import DrahimPortfolioPerformance from '../screens/portfolio/portfolioPerformance';
import DrahimTopupAmount from '../screens/portfolio/topup/enterAmount';
import DrahimTopupConfirmation from '../screens/portfolio/topup/confirmation';
import DrahimTopupVerification from '../screens/portfolio/topup/otp';
import DrahimTopupSuccess from '../screens/portfolio/topup/success';
import DrahimWithdrawAmount from '../screens/portfolio/withdraw/enterAmount';
import DrahimWithdrawConfirmation from '../screens/portfolio/withdraw/confirmation';
import DrahimWithdrawVerification from '../screens/portfolio/withdraw/otp';
import DrahimWithdrawNafath from '../screens/portfolio/withdraw/nafath';
import DrahimWithdrawSuccess from '../screens/portfolio/withdraw/success';

const Stack = createStackNavigator();

export const DrahimRoutes = () => {
  return (
    <CreationContextProvider>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
        initialRouteName={PrivateRoutes.DRAHIM.LANDING}>
        <Stack.Screen name={PrivateRoutes.DRAHIM.LANDING} component={DrahimLanding} />
        <Stack.Screen name={PrivateRoutes.DRAHIM.WELCOME} component={DrahimWelcome} />
        <Stack.Screen
          name={PrivateRoutes.DRAHIM.PERSONAL_INFORMATION}
          component={DrahimPersonalInformation}
        />
        <Stack.Screen
          name={PrivateRoutes.DRAHIM.PERSONAL_INFO_QUESTIONS}
          component={DrahimPersonalInfoQuestions}
        />
        <Stack.Screen name={PrivateRoutes.DRAHIM.EMPLOYMENT_INFO} component={DrahimEmploymentInfo} />
        <Stack.Screen
          name={PrivateRoutes.DRAHIM.INCOME_AND_WEALTH_INFO}
          component={DrahimIncomeAndWealthInfo}
        />
        <Stack.Screen name={PrivateRoutes.DRAHIM.INVESTMENT_INFO} component={DrahimInvestmentInfo} />
        <Stack.Screen name={PrivateRoutes.DRAHIM.VERIFICATION} component={DrahimVerification} />
        <Stack.Screen name={PrivateRoutes.DRAHIM.CONFIRMATION} component={DrahimConfirmation} />
        <Stack.Screen name={PrivateRoutes.DRAHIM.SUCCESS} component={DrahimSuccess} />
        <Stack.Screen name={PrivateRoutes.DRAHIM.REJECTED} component={DrahimRejected} />
        <Stack.Screen name={PrivateRoutes.DRAHIM.SELECT_PORTFOLIO} component={DrahimSelectPortfolio} />
        <Stack.Screen name={PrivateRoutes.DRAHIM.PORTFOLIO_DETAILS} component={DrahimPortfolioDetails} />
        <Stack.Screen name={PrivateRoutes.DRAHIM.PORTFOLIO_SUCCESS} component={DrahimPortfolioSuccess} />
        <Stack.Screen name={PrivateRoutes.DRAHIM.MAIN_PROFILE} component={DrahimMainProfile} />
        <Stack.Screen
          name={PrivateRoutes.DRAHIM.PORTFOLIO_PERFORMANCE}
          component={DrahimPortfolioPerformance}
        />
        <Stack.Screen name={PrivateRoutes.DRAHIM.TOPUP_AMOUNT} component={DrahimTopupAmount} />
        <Stack.Screen name={PrivateRoutes.DRAHIM.TOPUP_CONFIRMATION} component={DrahimTopupConfirmation} />
        <Stack.Screen
          name={PrivateRoutes.DRAHIM.TOPUP_VERIFICATION}
          component={DrahimTopupVerification}
        />
        <Stack.Screen name={PrivateRoutes.DRAHIM.TOPUP_SUCCESS} component={DrahimTopupSuccess} />
        <Stack.Screen name={PrivateRoutes.DRAHIM.WITHDRAW_AMOUNT} component={DrahimWithdrawAmount} />
        <Stack.Screen name={PrivateRoutes.DRAHIM.WITHDRAW_CONFIRMATION} component={DrahimWithdrawConfirmation} />
        <Stack.Screen
          name={PrivateRoutes.DRAHIM.WITHDRAW_VERIFICATION}
          component={DrahimWithdrawVerification}
        />
        <Stack.Screen name={PrivateRoutes.DRAHIM.WITHDRAW_NAFATH} component={DrahimWithdrawNafath} />
        <Stack.Screen name={PrivateRoutes.DRAHIM.WITHDRAW_SUCCESS} component={DrahimWithdrawSuccess} />
      </Stack.Navigator>
    </CreationContextProvider>
  );
};
