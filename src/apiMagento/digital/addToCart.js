// @flow
import axios from 'axios';
import i18n from 'i18next';

import {setUserDigitalCartId} from 'urpay/redux/redux.actions';

import {RootReducer} from '../../../App';
import Env from '../../../env';
import GetMagentoToken from './getMagentoToken';

const AddToCart = async (sku: string, qty: number): Promise<any> => {
  const {UserDigitalCartId, UserDetails} = RootReducer.getState();

  let cartId;
  if (UserDigitalCartId) {
    cartId = UserDigitalCartId;
  } else {
    cartId = await CreateCart();
  }
  return new Promise((resolve, reject) => {
    // axios
    //   .post(
    //     Env.BASE_URL_3 + '/1.0.0/customer-carts/products',
    //     {
    //       cartItem: {
    //         quote_id: cartId,
    //         sku: sku,
    //         qty: qty,
    //       },
    //     },
    //     {
    //       headers: {
    //         'X-IBM-Client-Id': Env.XIBMCLIENT_ID,
    //         storeCode: i18n.language === 'ar' ? 'AR' : 'EN',
    //         Authorization: 'Bearer ' + UserDetails.marketPlaceToken,
    //       },
    //     }
    //   )
    //   .then((response) => {
    //     resolve(response);
    //   })
    //   .catch((error) => {
    //     console.error('AddToCart', error);
    //     reject(error);
    //   });
  });
};

export default AddToCart;

export const AddCustomerDetails = async (): Promise<any> => {
  const {UserDetails} = RootReducer.getState();
  return new Promise((resolve, reject) => {
    // axios
    //   .post(
    //     Env.BASE_URL_3 + '/1.0.0/customer-carts/shipping-information',
    //     {
    //       addressInformation: {
    //         billingAddress: {
    //           firstname: 'test1',
    //           lastname: 'test2',
    //           email: UserDetails?.email,
    //           street: ['test', '1234'],
    //           telephone: UserDetails?.phoneNumber,
    //           postcode: '11111',
    //           city: 'Ar Riyad',
    //           country_id: 'SA',
    //           region_id: 1,
    //         },
    //         shippingAddress: {
    //           firstname: 'test',
    //           lastname: 'test2',
    //           email: UserDetails?.email,
    //           street: ['test', '1234'],
    //           telephone: UserDetails?.phoneNumber,
    //           postcode: '11111',
    //           city: 'Ar Riyad',
    //           country_id: 'SA',
    //           region_id: 1,
    //           sameAsBilling: 1,
    //         },
    //         shippingCarrierCode: 'mpfixrate',
    //         shippingMethodCode: 'mpfixrate',
    //       },
    //     },
    //     {
    //       headers: {
    //         'X-IBM-Client-Id': Env.XIBMCLIENT_ID,
    //         Authorization: 'Bearer ' + UserDetails?.marketPlaceToken,
    //         storeCode: i18n.language === 'ar' ? 'AR' : 'EN',
    //       },
    //     }
    //   )
    //   .then((res) => {
    //     resolve(res);
    //   })
    //   .catch((error) => {
    //     reject(error);
    //   });
  });
};
export const getCartTotal = async (): Promise<any> => {
  const {UserDetails} = RootReducer.getState();
  return new Promise((resolve, reject) => {
    // axios
    //   .get(Env.BASE_URL_3 + '/1.0.0/customer-carts/totals', {
    //     headers: {
    //       'X-IBM-Client-Id': Env.XIBMCLIENT_ID,
    //       Authorization: 'Bearer ' + UserDetails?.marketPlaceToken,
    //       storeCode: i18n.language === 'ar' ? 'AR' : 'EN',
    //     },
    //   })
    //   .then((response) => {
    //     resolve(response);
    //   })
    //   .catch((error) => {
    //     reject(error);
    //   });
  });
};

export const getCartItems = async (): Promise<any> => {
  const {UserDetails} = RootReducer.getState();
  return new Promise((resolve, reject) => {
    // axios
    //   .get(Env.BASE_URL_3 + '/1.0.0/customer-carts/items', {
    //     headers: {
    //       'X-IBM-Client-Id': Env.XIBMCLIENT_ID,
    //       Authorization: 'Bearer ' + UserDetails?.marketPlaceToken,
    //       storeCode: i18n.language === 'ar' ? 'AR' : 'EN',
    //     },
    //   })
    //   .then((response) => {
    //     resolve(response);
    //   })
    //   .catch((error) => {
    //     console.error('getCartItems', error);
    //     reject(error);
    //   });
  });
};

export const updateCartItem = async (
  quote_id,
  item_id,
  sku,
  qty
): Promise<any> => {
  const {UserDetails} = RootReducer.getState();
  return new Promise((resolve, reject) => {
    // axios
    //   .post(
    //     Env.BASE_URL_3 + '/1.0.0/customer-carts/update/products',
    //     {
    //       cartItem: {
    //         quote_id: quote_id,
    //         item_id: item_id,
    //         sku: sku,
    //         qty: qty,
    //       },
    //     },
    //     {
    //       headers: {
    //         'X-IBM-Client-Id': Env.XIBMCLIENT_ID,
    //         Authorization: 'Bearer ' + UserDetails?.marketPlaceToken,
    //         storeCode: i18n.language === 'ar' ? 'AR' : 'EN',
    //       },
    //     }
    //   )
    //   .then((response) => {
    //     resolve(response);
    //   })
    //   .catch((error) => {
    //     console.error('updateCartItem', error);
    //     reject(error);
    //   });
  });
};

export const deleteCartItem = async (item_id): Promise<any> => {
  const {UserDetails} = RootReducer.getState();
  return new Promise((resolve, reject) => {
    // axios
    //   .delete(Env.BASE_URL_3 + `/1.0.0/customer-carts/products/${item_id}`, {
    //     headers: {
    //       'X-IBM-Client-Id': Env.XIBMCLIENT_ID,
    //       Authorization: 'Bearer ' + UserDetails?.marketPlaceToken,
    //       storeCode: i18n.language === 'ar' ? 'AR' : 'EN',
    //     },
    //   })
    //   .then((response) => {
    //     resolve(response);
    //   })
    //   .catch((error) => {
    //     reject(error);
    //   });
  });
};
export const CreateCart = async (): Promise<any> => {
  const {UserDetails} = RootReducer.getState();
  let token;
  if (UserDetails.marketPlaceToken) {
    token = UserDetails?.marketPlaceToken;
  } else {
    token = await GetMagentoToken();
  }
  return new Promise((resolve, reject) => {
    // axios
    //   .post(
    //     Env.BASE_URL_3 + '/1.0.0/customer-carts',
    //     {},
    //     {
    //       headers: {
    //         'X-IBM-Client-Id': Env.XIBMCLIENT_ID,
    //         Authorization: 'Bearer ' + token,
    //         storeCode: i18n.language === 'ar' ? 'AR' : 'EN',
    //       },
    //     }
    //   )
    //   .then((response) => {
    //     RootReducer.dispatch(setUserDigitalCartId(response.data));
    //     resolve(response.data);
    //   })
    //   .catch((error) => {
    //     reject(error);
    //   });
  });
};
