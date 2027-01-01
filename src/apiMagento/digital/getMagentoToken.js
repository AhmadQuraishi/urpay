import API from '../../api';
import axios from 'axios';
import {RootReducer} from '../../../App';
import Env from '../../../env';

import {SetUserDetails} from 'urpay/redux/redux.actions';

const GetMagentoToken = async () => {
  return new Promise((resolve, reject) => {
    const {UserDetails} = RootReducer.getState();
    // axios
    //   .post(
    //     `${Env.BASE_URL_3}/wallet-customer-authentication/v1/tokens`,
    //     {
    //       consumer_id: UserDetails.consumerId,
    //       jwt_token: API.headerData.securityToken,
    //     },
    //     {
    //       headers: {
    //         'X-IBM-Client-Id': Env.XIBMCLIENT_ID, //'1142ac2e770d9356312321bb300b690f',
    //         'X-IBM-Client-Secret': Env.XIBMCLIENT_SECRET, // 'fb58ce65a53b20013a6959d62e70f12b',
    //         'x-store-code': 'EN',
    //         'content-type': 'application/json',
    //         'x-session-id': API.headerData.sessionId,
    //       },
    //     }
    //   )
    //   .then((response) => {
    //     RootReducer.dispatch(
    //       SetUserDetails({
    //         marketPlaceToken: response.data[0].token,
    //         digitalMagentoCustomerId: response.data[0].magento_customer_id,
    //         email: response.data[0].email,
    //       })
    //     );
    //     resolve(response.data[0].token);
    //   })
    //   .catch((error) => {
    //     reject(error);
    //   });
  });
};

export default GetMagentoToken;
