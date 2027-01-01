// @flow
import axios from 'axios';
import Env from '../../../env';
import {RootReducer} from '../../../App';
import GetMagentoToken from './getMagentoToken';

const GetOrderDetails = async (incrementId): Promise<any> => {
  const {UserDetails} = RootReducer.getState();
  let token;
  if (UserDetails.marketPlaceToken) {
    token = UserDetails.marketPlaceToken;
  } else {
    token = await GetMagentoToken();
  }
  // return new Promise((resolve, reject) => {
  //   axios
  //     .get(Env.BASE_URL_3 + '/wallet-order-details/v1/' + incrementId, {
  //       headers: {
  //         'X-IBM-Client-Id': Env.XIBMCLIENT_ID,
  //         'X-IBM-Client-Secret': Env.XIBMCLIENT_SECRET,
  //         'x-store-code': 'EN',
  //         Authorization: 'Bearer ' + token,
  //       },
  //     })
  //     .then((response) => {
  //       resolve(response.data[0]);
  //     })
  //     .catch((error) => {
  //       reject(error);
  //     });
  // });
};

export default GetOrderDetails;
