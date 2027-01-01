import {createStackNavigator} from '@react-navigation/stack';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import FamilyWalletDashboard from '../screens/familyWalletDashboard';
import MemberId from '../screens/addFamilyMember/memberId';
import MemberNumber from '../screens/addFamilyMember/memberNumber';
import MemberBirthday from '../screens/addFamilyMember/memberBirthday';
import MemberSuccessScreen from '../screens/addFamilyMember/memberSuccessScreen';
import MemberKYC from '../screens/addFamilyMember/memberKyc';
import {FamilyMemberProvider} from './context/familyMemberContext';

// TOPUP
import TopupAmount from '../screens/addMoney/topup/topupAmount';
import TopUpDetails from '../screens/addMoney/topup/topupDetails';
import TopUpSuccess from '../screens/addMoney/topup/topUpSuccess';
import TopupOTP from '../screens/addMoney/topup/topupOtp';

// AUTO TOPUP
import ScheduleAutoTopup from '../screens/addMoney/autoTopup/scheduleAutoTopup';
import AutoTopupAmount from '../screens/addMoney/autoTopup/autoTopupAmount';
import AutoTopUpDetails from '../screens/addMoney/autoTopup/autoTopupDetails';
import AutoTopupOTP from '../screens/addMoney/autoTopup/autoTopupOtp';
import AutoTopUpSuccess from '../screens/addMoney/autoTopup/autoTopupSuccess';

// Members
import MemberDetails from '../screens/memberDetails';
import KidSettings from '../screens/kidSettings';

// Missions
import MissionsDashboard from '../screens/missions/missionsDashboard';
import AddMission from '../screens/missions/addMission';
import MissionRewardAmount from '../screens/missions/missionRewardAmount';
import MissionDeadline from '../screens/missions/missionDeadline';
import MissionSuccess from '../screens/missions/missionSuccess';
import AddMissionDetails from '../screens/missions/addMissionDetails';
import MissionDetails from '../screens/missions/missionDetails';
import SendRewardOTP from '../screens/missions/sendRewardOtp';
import AutoTopupSettings from '../screens/addMoney/autoTopup/autoTopupSettings';
import AutoTopupEdit from '../screens/addMoney/autoTopup/autoTopupEdit';

// Family Requests
import FamilyRequestsScreen from '../screens/familyRequests';
import FamilyRequestDetails from '../screens/familyRequestDetails';
import VerifyChildBirthdate from '../screens/verifyChildBirthdate';
import ChildVerification from '../screens/childVerification';

const Stack = createStackNavigator();

export const FamilyRoutes = () => {
  return (
    <FamilyMemberProvider>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
        initialRouteName={PrivateRoutes.FAMILY_ROUTES.FAMILY_MEMBERS_DASHBOARD}>
        <Stack.Screen
          name={PrivateRoutes.FAMILY_ROUTES.FAMILY_MEMBERS_DASHBOARD}
          component={FamilyWalletDashboard}
        />
        <Stack.Screen
          name={PrivateRoutes.FAMILY_ROUTES.MEMBER_ID}
          component={MemberId}
        />
        <Stack.Screen
          name={PrivateRoutes.FAMILY_ROUTES.MEMBER_NUMBER}
          component={MemberNumber}
        />
        <Stack.Screen
          name={PrivateRoutes.FAMILY_ROUTES.MEMBER_BIRTHDAY}
          component={MemberBirthday}
        />
        <Stack.Screen
          name={PrivateRoutes.FAMILY_ROUTES.ADD_FAMILY_MEMBER_SUCCESS}
          component={MemberSuccessScreen}
        />
        <Stack.Screen
          name={PrivateRoutes.FAMILY_ROUTES.MEMBER_KYC}
          component={MemberKYC}
        />
        <Stack.Screen
          name={PrivateRoutes.FAMILY_ROUTES.TOPUP_AMOUNT}
          component={TopupAmount}
        />
        <Stack.Screen
          name={PrivateRoutes.FAMILY_ROUTES.TOPUP_DETAILS}
          component={TopUpDetails}
        />
        <Stack.Screen
          name={PrivateRoutes.FAMILY_ROUTES.TOPUP_OTP}
          component={TopupOTP}
        />

        <Stack.Screen
          name={PrivateRoutes.FAMILY_ROUTES.AUTO_TOPUP_OTP}
          component={AutoTopupOTP}
        />
        <Stack.Screen
          name={PrivateRoutes.FAMILY_ROUTES.TOPUP_SUCCESS}
          component={TopUpSuccess}
        />

        <Stack.Screen
          name={PrivateRoutes.FAMILY_ROUTES.AUTO_TOPUP_SUCCESS}
          component={AutoTopUpSuccess}
        />
        <Stack.Screen
          name={PrivateRoutes.FAMILY_ROUTES.SCHEDULE_AUTO_TOPUP}
          component={ScheduleAutoTopup}
        />
        <Stack.Screen
          name={PrivateRoutes.FAMILY_ROUTES.AUTO_TOPUP_AMOUNT}
          component={AutoTopupAmount}
        />
        <Stack.Screen
          name={PrivateRoutes.FAMILY_ROUTES.AUTO_TOPUP_DETAILS}
          component={AutoTopUpDetails}
        />
        <Stack.Screen
          name={PrivateRoutes.FAMILY_ROUTES.MEMBER_DETAILS}
          component={MemberDetails}
        />

        <Stack.Screen
          name={PrivateRoutes.FAMILY_ROUTES.KID_SETTINGS}
          component={KidSettings}
        />

        <Stack.Screen
          name={PrivateRoutes.FAMILY_ROUTES.MISSIONS_DASHBOARD}
          component={MissionsDashboard}
        />

        <Stack.Screen
          name={PrivateRoutes.FAMILY_ROUTES.MISSION_DETAILS}
          component={MissionDetails}
        />

        <Stack.Screen
          name={PrivateRoutes.FAMILY_ROUTES.ADD_MISSION}
          component={AddMission}
        />

        <Stack.Screen
          name={PrivateRoutes.FAMILY_ROUTES.MISSION_REWARD_AMOUNT}
          component={MissionRewardAmount}
        />

        <Stack.Screen
          name={PrivateRoutes.FAMILY_ROUTES.MISSION_DEADLINE}
          component={MissionDeadline}
        />

        <Stack.Screen
          name={PrivateRoutes.FAMILY_ROUTES.ADD_MISSION_DETAILS}
          component={AddMissionDetails}
        />

        <Stack.Screen
          name={PrivateRoutes.FAMILY_ROUTES.ADD_MISSION_SUCCESS}
          component={MissionSuccess}
        />

          <Stack.Screen
          name={PrivateRoutes.FAMILY_ROUTES.MISSION_REWARD_OTP}
          component={SendRewardOTP}
        />

        <Stack.Screen
          name={PrivateRoutes.FAMILY_ROUTES.AUTO_TOPUP_SETTINGS}
          component={AutoTopupSettings}
        />
        <Stack.Screen
          name={PrivateRoutes.FAMILY_ROUTES.AUTO_TOPUP_EDIT}
          component={AutoTopupEdit}/>

        {/* Family Requests */}
        <Stack.Screen
          name={PrivateRoutes.FAMILY_ROUTES.FAMILY_REQUESTS_LIST}
          component={FamilyRequestsScreen}
        />
        <Stack.Screen
          name={PrivateRoutes.FAMILY_ROUTES.FAMILY_REQUEST_DETAILS}
          component={FamilyRequestDetails}
        />
        <Stack.Screen
          name={PrivateRoutes.FAMILY_ROUTES.VERIFY_CHILD_BIRTHDATE}
          component={VerifyChildBirthdate}
        />
        <Stack.Screen
          name={PrivateRoutes.FAMILY_ROUTES.CHILD_VERIFICATION}
          component={ChildVerification}
        />
      </Stack.Navigator>
    </FamilyMemberProvider>
  );
};
