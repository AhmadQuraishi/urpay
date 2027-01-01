// @flow

import { createNativeStackNavigator } from '@react-navigation/native-stack';
import * as React from 'react';
import MarketPlaceCart from 'src/v2/features/marketplace/screens/cart';
import MarketPlaceCheckout from 'src/v2/features/marketplace/screens/checkout';
import MarketPlaceLanding from 'src/v2/features/marketplace/screens/landingPage';
import MarketPlacePastOrders from 'src/v2/features/marketplace/screens/orderHistory';
import MarketPlaceOrderResult from 'src/v2/features/marketplace/screens/orderResult';
import ProductDetails from 'src/v2/features/marketplace/screens/productDetails';
import DMPPromoHistory from 'src/v2/features/marketplace/digital/screens/promoHistory';
import ProductsSearch from 'src/v2/features/marketplace/screens/search';
import DigitalProductsWishlist from 'src/v2/features/marketplace/screens/wishlist';
import MarketPlaceOrderDetails from 'src/v2/features/marketplace/screens/orderDetails';
import SearchSort from 'src/v2/features/marketplace/screens/sort';
import MarketPlaceRoutesList from 'src/v2/features/marketplace/routes/RoutesList';
import { NewGift } from 'src/v2/features/marketplace/digital/screens/egift/newGift';
import DMPEGiftHistory from 'src/v2/features/marketplace/digital/screens/egift/giftHistory';
import GiftContactsList from 'src/v2/features/marketplace/components/ManageContacts/GiftContactsList';
import EnterContactNumber from 'src/v2/features/marketplace/components/ManageContacts/EnterContactNumber';
import EnterContactName from 'src/v2/features/marketplace/components/ManageContacts/EnterContactName';
import GiftSelectCard from 'src/v2/features/marketplace/digital/components/ManageGiftCard/components/GiftSelectCard';
import GiftPersonalizeCard from 'src/v2/features/marketplace/digital/components/ManageGiftCard/components/personalizeMessage';
import DMPEGiftDetails from 'src/v2/features/marketplace/digital/screens/egift/giftDetails';
import ProductsCategorySearch from '../screens/productsCategorySearch';
import MarketPlaceOTP from 'src/v2/features/marketplace/screens/otp';
import PhysicalAddDeliveryAddress from 'src/v2/features/marketplace/physical/screens/addDeliveryAddress';
import PhysicalReturnItems from 'src/v2/features/marketplace/physical/screens/returnItems';
import PhysicalReturnSuccess from 'src/v2/features/marketplace/physical/screens/returnSuccess';
import PromotionalProductsSearch from '../screens/promotionalProductsSearch';
import GiftPreviewCard from 'src/v2/features/marketplace/digital/components/ManageGiftCard/components/previewCard';
import PhysicalManageDeliveryAddresses from 'src/v2/features/marketplace/physical/screens/manageDeliveryAddresses';

const StackNavigation = createNativeStackNavigator();

export const MarketplaceRoutes = (): React.Element<any, any> => {
  return (
    <StackNavigation.Navigator
      
      screenOptions={{
        headerShown: false,
      }}
      headerMode={'none'}>
      <StackNavigation.Screen
        
        name={MarketPlaceRoutesList.MARKETPLACE_MAIN_PAGE}
        component={MarketPlaceLanding}
      />
      <StackNavigation.Screen
        
        name={MarketPlaceRoutesList.WISHLIST}
        component={DigitalProductsWishlist}
      />
      <StackNavigation.Screen
        
        name={MarketPlaceRoutesList.PRODUCT_DETAILS}
        component={ProductDetails}
      />
      <StackNavigation.Screen
        
        name={MarketPlaceRoutesList.PAST_ORDERS}
        component={MarketPlacePastOrders}
      />

      <StackNavigation.Screen
        
        name={MarketPlaceRoutesList.DIGITAL.PROMO_HISTORY}
        component={DMPPromoHistory}
      />
      <StackNavigation.Screen
        
        name={MarketPlaceRoutesList.PAST_ORDER_DETAILS}
        component={MarketPlaceOrderDetails}
      />

      <StackNavigation.Screen
        
        name={MarketPlaceRoutesList.SEARCH}
        component={ProductsSearch}
      />
      <StackNavigation.Screen
        
        name={MarketPlaceRoutesList.CATEGORY_SEARCH}
        component={ProductsCategorySearch}
      />
      <StackNavigation.Screen
        
        name={MarketPlaceRoutesList.DIGITAL.DigitalProductsSearch}
        component={ProductsCategorySearch}
      />
      <StackNavigation.Screen
        
        name={MarketPlaceRoutesList.PROMOTIONAL_PRODUCT_SEARCH}
        component={PromotionalProductsSearch}
      />
      <StackNavigation.Screen
        
        name={MarketPlaceRoutesList.MARKETPLACE_CHECKOUT}
        component={MarketPlaceCheckout}
      />
      <StackNavigation.Screen
        
        name={MarketPlaceRoutesList.MARKETPLACE_ORDER_RESULT}
        component={MarketPlaceOrderResult}
      />
      <StackNavigation.Screen
        
        name={MarketPlaceRoutesList.CART}
        component={MarketPlaceCart}
      />
      {/* Gift */}
      <StackNavigation.Screen
        
        name={MarketPlaceRoutesList.DIGITAL.NEW_GIFT}
        component={NewGift}
      />
      <StackNavigation.Screen
        
        name={MarketPlaceRoutesList.DIGITAL.GIFT_HISTORY}
        component={DMPEGiftHistory}
      />
      <StackNavigation.Screen
        
        name={MarketPlaceRoutesList.DIGITAL.GIFT_DETAILS}
        component={DMPEGiftDetails}
      />
      <StackNavigation.Screen
        
        name={MarketPlaceRoutesList.DIGITAL.GIFT_CONTACTS_LIST}
        component={GiftContactsList}
      />
      <StackNavigation.Screen
        
        name={MarketPlaceRoutesList.DIGITAL.GIFT_ENTER_CONTACT_NUMBER}
        component={EnterContactNumber}
      />
      <StackNavigation.Screen
        
        name={MarketPlaceRoutesList.DIGITAL.GIFT_ENTER_CONTACT_NAME}
        component={EnterContactName}
      />
      <StackNavigation.Screen
        
        name={MarketPlaceRoutesList.DIGITAL.GIFT_SELECT_CARD}
        component={GiftSelectCard}
      />
      <StackNavigation.Screen
        
        name={MarketPlaceRoutesList.DIGITAL.GIFT_PERSONALIZE_CARD}
        component={GiftPersonalizeCard}
      />
      <StackNavigation.Screen
        
        name={MarketPlaceRoutesList.DIGITAL.GIFT_PREVIEW_CARD}
        component={GiftPreviewCard}
      />
      <StackNavigation.Screen
        
        name={MarketPlaceRoutesList.SEARCH_SORT}
        component={SearchSort}
      />
      <StackNavigation.Screen
        
        name={MarketPlaceRoutesList.MARKETPLACE_OTP}
        component={MarketPlaceOTP}
      />
      <StackNavigation.Screen
        name={MarketPlaceRoutesList.PHYSICAL.PHYSICAL_ADD_DELIVERY_ADDRESS}
        component={PhysicalAddDeliveryAddress}
      />

      <StackNavigation.Screen
        name={MarketPlaceRoutesList.PHYSICAL.PHYSICAL_MANAGE_DELIVERY_ADDRESSES}
        component={PhysicalManageDeliveryAddresses}
      />

      <StackNavigation.Screen
        name={MarketPlaceRoutesList.PHYSICAL.PHYSICAL_RETURN_ITEMS}
        component={PhysicalReturnItems}
      />
      <StackNavigation.Screen
        name={MarketPlaceRoutesList.PHYSICAL.PHYSICAL_RETURN_SUCCESS}
        component={PhysicalReturnSuccess}
      />
    </StackNavigation.Navigator>
  );
};
