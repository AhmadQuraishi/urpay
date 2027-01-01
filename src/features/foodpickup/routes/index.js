// @flow

import getTestId from 'urpay/utils/getTestId';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import * as React from 'react';
import {
  ModalRoutes,
  PrivateRoutes as PRV_Routes,
} from 'src/features/foodpickup/routes/RoutesList';
import {NGOFoodPickUp} from 'src/features/foodpickup/screens/homePage';
import {NGOFoodPickupSearch} from 'src/features/foodpickup/screens/search';
import {NGOFoodPickupMenuItemSearch} from 'src/features/foodpickup/screens/menuList/search';
import CancelOrderScreen from 'src/features/foodpickup/screens/cancelOrder/CancelOrderScreen';
import CartManagement from 'src/features/foodpickup/screens/cartManagement';
import {SelectLocation} from 'src/features/foodpickup/screens/location/selectLocation';
import {NGOMenuList} from 'src/features/foodpickup/screens/menuList';
import {AddCarInstruction} from 'src/features/foodpickup/screens/carManagement/addCarInstruction';
import {CarManagement} from 'src/features/foodpickup/screens/carManagement';
import {MenuItemDetails} from 'src/features/foodpickup/screens/menuItemDetails';
import {BranchListMap} from 'src/features/foodpickup/screens/menuList/branchListMap';
import {BranchList} from 'src/features/foodpickup/screens/menuList/branchList';
import {CloseBranch} from 'src/features/foodpickup/screens/menuList/closed';
import {NGOFoodPickUpPastOrders} from 'src/features/foodpickup/screens/pastOrders';
import {NGOCheckOut} from 'src/features/foodpickup/screens/orderStatus/checkout';
import {ExploreOption} from 'src/features/foodpickup/screens/ExploreOption';
import NGOOrderStatus from 'src/features/foodpickup/screens/orderStatus/ngoOrderStatus';

const StackNavigation = createNativeStackNavigator();

export const NGOFoodPickUpRoutes = () => {
  return (
    <StackNavigation.Navigator
      {...getTestId(
        'StackNavigation.Navigator.ea6b407c-b1da-4ed8-a8c9-65a83090b937'
      )}
      screenOptions={{
        headerShown: false,
      }}
      headerMode={'none'}>
      <StackNavigation.Screen
        {...getTestId(
          'StackNavigation.Screen.17f2b320-0b31-47e9-b3f7-40fae5243ff8'
        )}
        name={PRV_Routes.NGO.FOODPICKUP}
        component={NGOFoodPickUp}
      />
      <StackNavigation.Screen
        {...getTestId(
          'StackNavigation.Screen.b08a7246-2618-4870-9250-ed5c5330c87c'
        )}
        name={ModalRoutes.NGO.SEARCH}
        component={NGOFoodPickupSearch}
      />
      <StackNavigation.Screen
        {...getTestId(
          'StackNavigation.Screen.11681283-bb74-4a35-8030-2de7f6f4902d'
        )}
        name={ModalRoutes.NGO.MENU_SEARCH}
        component={NGOFoodPickupMenuItemSearch}
      />
      <StackNavigation.Screen
        {...getTestId(
          'StackNavigation.Screen.0ffcb001-647d-4e7c-84e8-df676753bd4a'
        )}
        name={PRV_Routes.NGO.CANCEL_ORDER}
        component={CancelOrderScreen}
      />
      <StackNavigation.Screen
        {...getTestId(
          'StackNavigation.Screen.c431ca67-4177-4ddd-b8b2-9ff1f80e82c6'
        )}
        name={ModalRoutes.NGO.CART_MANAGEMENT}
        component={CartManagement}
        // options={{presentation: 'modal'}}
      />
      <StackNavigation.Screen
        {...getTestId(
          'StackNavigation.Screen.4de1d8fb-8be3-4117-a565-6a3b952a44b4'
        )}
        name={ModalRoutes.NGO.LOCATION}
        component={SelectLocation}
      />
      <StackNavigation.Screen
        {...getTestId(
          'StackNavigation.Screen.d1bf10f0-ff74-41b7-b66f-ebce14386d91'
        )}
        name={PRV_Routes.NGO.MENULIST}
        component={NGOMenuList}
        // options={{presentation: 'modal'}}
      />

      <StackNavigation.Screen
        {...getTestId(
          'StackNavigation.Screen.10765578-e3a2-46e4-a6b9-5e4c437e1608'
        )}
        name={ModalRoutes.NGO.ADD_CAR_INSTRUCTION}
        component={AddCarInstruction}
        // options={{presentation: 'modal'}}
      />
      <StackNavigation.Screen
        {...getTestId(
          'StackNavigation.Screen.f71e36c5-67de-43cf-b66d-8dd1970bc6b8'
        )}
        name={ModalRoutes.NGO.ADD_CAR}
        component={CarManagement}
        // options={{presentation: 'modal'}}
      />

      <StackNavigation.Screen
        {...getTestId(
          'StackNavigation.Screen.45427834-a596-4601-9d64-61f9259cb012'
        )}
        name={ModalRoutes.NGO.ITEM_DETAILS}
        component={MenuItemDetails}
        // options={{presentation: 'modal'}}
      />
      <StackNavigation.Screen
        {...getTestId(
          'StackNavigation.Screen.e531baf1-355a-4682-9bdf-f26e6b80b888'
        )}
        name={ModalRoutes.NGO.BRANCH_LIST_MAP}
        component={BranchListMap}
        // options={{presentation: 'modal'}}
      />
      <StackNavigation.Screen
        {...getTestId(
          'StackNavigation.Screen.7c48c190-f3f7-47e2-9ba5-afb86f0f0963'
        )}
        name={ModalRoutes.NGO.BRANCH_LIST}
        component={BranchList}
        // options={{presentation: 'modal'}}
      />
      <StackNavigation.Screen
        {...getTestId(
          'StackNavigation.Screen.d74678e4-a7d6-40f0-9569-781124522460'
        )}
        name={ModalRoutes.NGO.CLOSED}
        component={CloseBranch}
        options={{presentation: 'modal'}}
      />
      <StackNavigation.Screen
        {...getTestId(
          'StackNavigation.Screen.a6c30ca1-22f5-47d9-b692-f31b1f746daf'
        )}
        name={ModalRoutes.NGO.ORDER_STATUS}
        component={NGOOrderStatus}
        //options={{presentation: 'modal'}}
      />
      <StackNavigation.Screen
        {...getTestId(
          'StackNavigation.Screen.6b4634ff-feb3-4b85-88d1-a988a7bb5bf5'
        )}
        name={PRV_Routes.NGO.PAST_ORDERS}
        component={NGOFoodPickUpPastOrders}
      />
      <StackNavigation.Screen
        {...getTestId(
          'StackNavigation.Screen.55281a82-fdd4-4c6f-b611-8f10af324268'
        )}
        name={ModalRoutes.NGO.NGO_OTP}
        component={NGOCheckOut}
        //options={{presentation: 'modal'}}
      />
      <StackNavigation.Screen
        {...getTestId(
          'StackNavigation.Screen.a85970be-960b-45b9-bea2-487548ae6f7c'
        )}
        name={PRV_Routes.NGO.EXPLORE_OPTION}
        component={ExploreOption}
      />
    </StackNavigation.Navigator>
  );
};
