import axios from 'axios';
import Env from '../../../env';
import {RootReducer} from '../../../App';
import GetMagentoToken from './getMagentoToken';
import i18n from 'i18next';

export const addToWishlist = async (sku: string) => {
  // let token = await getToken();
  // const {UserDetails} = RootReducer.getState();
  // return new Promise((resolve, reject) => {
  //   axios
  //     .post(
  //       Env.BASE_URL_3 + '/1.0.0/wishlist/items',
  //       {
  //         customerId: UserDetails.digitalMagentoCustomerId,
  //         sku: sku,
  //       },
  //       {
  //         headers: {
  //           'X-IBM-Client-Id': Env.XIBMCLIENT_ID,
  //           storeCode: i18n.language === 'ar' ? 'AR' : 'EN',
  //           Authorization: 'Bearer ' + token,
  //         },
  //       },
  //     )
  //     .then((response) => {
  //       resolve(response.data);
  //     })
  //     .catch((error) => reject(error));
  // });
};
export const removeFromWishList = async (id: string) => {
  // let token = await getToken();
  // const {UserDetails} = RootReducer.getState();
  // return new Promise((resolve, reject) => {
  //   axios
  //     .delete(
  //       Env.BASE_URL_3 +
  //         '/1.0.0/customers/' +
  //         UserDetails.digitalMagentoCustomerId +
  //         '/wishlist/items/' +
  //         id,
  //       {
  //         headers: {
  //           'X-IBM-Client-Id': Env.XIBMCLIENT_ID,
  //           storeCode: i18n.language === 'ar' ? 'AR' : 'EN',
  //           Authorization: 'Bearer ' + token,
  //         },
  //       },
  //     )
  //     .then((response) => {
  //       resolve(response.data);
  //     })
  //     .catch((error) => reject(error));
  // });
};
export const getWishlist = async () => {
  // let token = await getToken();
  // const {UserDetails} = RootReducer.getState();
  // return new Promise((resolve, reject) => {
  //   axios
  //     .get(
  //       Env.BASE_URL_3 +
  //         '/1.0.0/customers/' +
  //         UserDetails.digitalMagentoCustomerId +
  //         '/wishlist/items?currentPage=1&pageSize=10',
  //       {
  //         headers: {
  //           'X-IBM-Client-Id': Env.XIBMCLIENT_ID,
  //           storeCode: i18n.language === 'ar' ? 'AR' : 'EN',
  //           Authorization: 'Bearer ' + token,
  //         },
  //       },
  //     )
  //     .then((response) => {
  //       resolve(response.data);
  //     })
  //     .catch((error) => reject(error));
  // });
};

const getToken = async () => {
  let token;
  const {UserDetails} = RootReducer.getState();
  if (UserDetails.marketPlaceToken) {
    token = UserDetails.marketPlaceToken;
  } else {
    token = await GetMagentoToken();
  }
  return token;
};
