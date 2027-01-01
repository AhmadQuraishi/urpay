// @flow

import getTestId from 'urpay/utils/getTestId';
import {
  ModalRoutes,
  PrivateRoutes as PRV_Routes,
} from 'src/features/foodpickup/routes/RoutesList';
import {NGOFoodPickUp} from 'src/features/foodpickup/screens/homePage';
import {NGOFoodPickupSearch} from 'src/features/foodpickup/screens/search';
import {NGOFoodPickupMenuItemSearch} from 'src/features/foodpickup/screens/menuList/search';
import CartManagement from 'src/features/foodpickup/screens/cartManagement';
import {SelectLocation} from 'src/features/foodpickup/screens/location/selectLocation';
import {NGOMenuList} from 'src/features/foodpickup/screens/menuList';
import {AddCarInstruction} from 'src/features/foodpickup/screens/carManagement/addCarInstruction';
import {CarManagement} from 'src/features/foodpickup/screens/carManagement';
import {MenuItemDetails} from 'src/features/foodpickup/screens/menuItemDetails';
import {BranchListMap} from 'src/features/foodpickup/screens/menuList/branchListMap';
import {BranchList} from 'src/features/foodpickup/screens/menuList/branchList';
import {CloseBranch} from 'src/features/foodpickup/screens/menuList/closed';
import NGOOrderStatus from 'src/features/foodpickup/screens/orderStatus/ngoOrderStatus';
import {NGOFoodPickUpPastOrders} from 'src/features/foodpickup/screens/pastOrders';
import {NGOCheckOut} from 'src/features/foodpickup/screens/orderStatus/checkout';
import {ExploreOption} from 'src/features/foodpickup/screens/ExploreOption';
import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import CancelOrderScreen from 'src/features/foodpickup/screens/cancelOrder/CancelOrderScreen';

const StackNavigation = createNativeStackNavigator();

export const NGOFoodPickUpRoutes = () => {
  return (
    <StackNavigation.Navigator
      {...getTestId(
        'StackNavigation.Navigator.038a51bc-84ab-431b-aa01-6c2b1386558d'
      )}
      screenOptions={{
        headerShown: false,
      }}
      headerMode={'none'}>
      <StackNavigation.Screen
        {...getTestId(
          'StackNavigation.Screen.952a50c5-7ea5-4b03-9a7b-4024bb5f5483'
        )}
        name={PRV_Routes.NGO.FOODPICKUP}
        component={NGOFoodPickUp}
      />
      <StackNavigation.Screen
        {...getTestId(
          'StackNavigation.Screen.f6397aaf-9577-4ae7-98d5-ef801800809d'
        )}
        name={ModalRoutes.NGO.SEARCH}
        component={NGOFoodPickupSearch}
      />
      <StackNavigation.Screen
        {...getTestId(
          'StackNavigation.Screen.1f406c32-ad49-45c1-97ea-9eae8575310b'
        )}
        name={ModalRoutes.NGO.MENU_SEARCH}
        component={NGOFoodPickupMenuItemSearch}
      />
      <StackNavigation.Screen
        {...getTestId(
          'StackNavigation.Screen.d0a75348-f76f-4309-a9e9-693683e5c164'
        )}
        name={PRV_Routes.NGO.CANCEL_ORDER}
        component={CancelOrderScreen}
      />
      <StackNavigation.Screen
        {...getTestId(
          'StackNavigation.Screen.91c276df-de02-4e3c-8525-9c7adbb17fd7'
        )}
        name={ModalRoutes.NGO.CART_MANAGEMENT}
        component={CartManagement}
        // options={{presentation: 'modal'}}
      />
      <StackNavigation.Screen
        {...getTestId(
          'StackNavigation.Screen.da7b5ed1-5da8-4bb3-9fec-86d8c1083c5c'
        )}
        name={ModalRoutes.NGO.LOCATION}
        component={SelectLocation}
      />
      <StackNavigation.Screen
        {...getTestId(
          'StackNavigation.Screen.9329e6a0-a135-4ebd-861c-90a1f96ca2dc'
        )}
        name={PRV_Routes.NGO.MENULIST}
        component={NGOMenuList}
        // options={{presentation: 'modal'}}
      />

      <StackNavigation.Screen
        {...getTestId(
          'StackNavigation.Screen.e5b10f77-5fbf-450b-9444-f9bae24f7111'
        )}
        name={ModalRoutes.NGO.ADD_CAR_INSTRUCTION}
        component={AddCarInstruction}
        // options={{presentation: 'modal'}}
      />
      <StackNavigation.Screen
        {...getTestId(
          'StackNavigation.Screen.63666235-d667-4eac-8399-a41a4c45355b'
        )}
        name={ModalRoutes.NGO.ADD_CAR}
        component={CarManagement}
        // options={{presentation: 'modal'}}
      />

      <StackNavigation.Screen
        {...getTestId(
          'StackNavigation.Screen.4224e6ae-4f27-40b4-a2ba-a20e82b436c0'
        )}
        name={ModalRoutes.NGO.ITEM_DETAILS}
        component={MenuItemDetails}
        // options={{presentation: 'modal'}}
      />
      <StackNavigation.Screen
        {...getTestId(
          'StackNavigation.Screen.37475ed1-f8d6-4362-9407-61f22e16438d'
        )}
        name={ModalRoutes.NGO.BRANCH_LIST_MAP}
        component={BranchListMap}
        // options={{presentation: 'modal'}}
      />
      <StackNavigation.Screen
        {...getTestId(
          'StackNavigation.Screen.48e287c6-7b9c-479f-8315-dad45004776f'
        )}
        name={ModalRoutes.NGO.BRANCH_LIST}
        component={BranchList}
        // options={{presentation: 'modal'}}
      />
      <StackNavigation.Screen
        {...getTestId(
          'StackNavigation.Screen.9240ee5f-eaa0-41d3-a02e-8a7b3624f994'
        )}
        name={ModalRoutes.NGO.CLOSED}
        component={CloseBranch}
        options={{presentation: 'modal'}}
      />
      <StackNavigation.Screen
        {...getTestId(
          'StackNavigation.Screen.863942f2-0f0e-4e5d-bd25-25ee705c58fa'
        )}
        name={ModalRoutes.NGO.ORDER_STATUS}
        component={NGOOrderStatus}
        //options={{presentation: 'modal'}}
      />
      <StackNavigation.Screen
        {...getTestId(
          'StackNavigation.Screen.baea6901-b54b-419b-9485-9d3a4c95ca3e'
        )}
        name={PRV_Routes.NGO.PAST_ORDERS}
        component={NGOFoodPickUpPastOrders}
      />
      <StackNavigation.Screen
        {...getTestId(
          'StackNavigation.Screen.5e385a2e-4e98-4f2c-9c1e-3f9eea51a541'
        )}
        name={ModalRoutes.NGO.NGO_OTP}
        component={NGOCheckOut}
        //options={{presentation: 'modal'}}
      />
      <StackNavigation.Screen
        {...getTestId(
          'StackNavigation.Screen.3730cf76-e975-4a8b-82e2-4688b791bac7'
        )}
        name={PRV_Routes.NGO.EXPLORE_OPTION}
        component={ExploreOption}
      />
    </StackNavigation.Navigator>
  );
};
