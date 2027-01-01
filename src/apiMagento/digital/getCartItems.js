// @flow
import axios from 'axios';
import Env from '../../../env';
import {RootReducer} from '../../../App';
import GetMagentoToken from './getMagentoToken';
import i18n from 'i18next';

const GetCartItems = async (): Promise<any> => {
  const {UserDetails} = RootReducer.getState();
  let token;
  if (UserDetails.marketPlaceToken) {
    token = UserDetails.marketPlaceToken;
  } else {
    token = await GetMagentoToken();
  }
  return new Promise((resolve, reject) => {
    // axios
    //   .get(Env.BASE_URL_3 + '/1.0.0/customer-carts/items', {
    //     headers: {
    //       'X-IBM-Client-Id': Env.XIBMCLIENT_ID,
    //       storeCode: i18n.language === 'ar' ? 'AR' : 'EN',
    //       Authorization: 'Bearer ' + token,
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

export default GetCartItems;
