import axios from 'axios';
import API from '../../api';
import Env from '../../../env';
import {RootReducer} from '../../../App';
import i18n from 'i18next';

export const PlaceOrder = async (
  method,
  walletNum,
  total,
  currency,
): Promise<any> => {
  return new Promise((resolve, reject) => {
    const {UserDetails} = RootReducer.getState();
    axios
      .put(
        Env.BASE_URL_3 + '/1.0.0/customer-carts/orders',
        {
          paymentMethod: {
            method: method,
          },
        },
        {
          headers: {
            // 'X-IBM-Client-Id': Env.XIBMCLIENT_ID,
            Authorization: 'Bearer ' + UserDetails.marketPlaceToken,
            storeCode: i18n.language === 'ar' ? 'AR' : 'EN',
            //'x-session-id': API.headerData.sessionId,
          },
        },
      )
      .then((response) => {
        // return axios.post(
        //   // Env.BASE_URL_3 + '/wallet-payment/v1/initiate',
        //   // {
        //   //   orderId: response.data,
        //   //   customerWalletNumber: walletNum,
        //   //   // total_transaction_amount: total,
        //   //   // currency: currency,
        //   //   jwtToken: API.headerData.securityToken,
        //   // },
        //   // {
        //   //   headers: {
        //   //     Authorization: 'Bearer ' + UserDetails.marketPlaceToken,
        //   //     'X-IBM-Client-Id': Env.XIBMCLIENT_ID,
        //   //     'X-IBM-Client-Secret': Env.XIBMCLIENT_SECRET,
        //   //     'x-store-code': 'EN',
        //   //     'x-session-id': API.headerData.sessionId,
        //   //   },
        //   // },
        // );
      })
      .then((response) => {
        resolve(response);
      })
      .catch((error) => {
        console.error('wallet-payment', error);
        reject(error.response.data);
      });
  });
};

export const ExecutePayment = async (obj): Promise<any> => {
  return new Promise((resolve, reject) => {
    const {UserDetails} = RootReducer.getState();
    // axios
    //   .post(
    //     Env.BASE_URL_3 + '/wallet-payment/v1/execute',
    //     {
    //       orderId: obj.orderId,
    //       customerWalletNumber: obj.customerWalletNumber,
    //       otpReference: obj.otpReference,
    //       otpValue: obj.otpValue,
    //       jwtToken: API.headerData.securityToken,
    //     },
    //     {
    //       headers: {
    //         'X-IBM-Client-Id': Env.XIBMCLIENT_ID,
    //         'X-IBM-Client-Secret': Env.XIBMCLIENT_SECRET,
    //         Authorization: 'Bearer ' + UserDetails.marketPlaceToken,
    //         'OTP-Token': API.headerData.otpToken,
    //         'x-session-id': API.headerData.sessionId,
    //         Signature: obj.signature,
    //       },
    //     },
    //   )
    //   .then((response) => {
    //     resolve(response);
    //   })
    //   .catch((error) => {
    //     console.error('wallet-payment', error);
    //     reject(error.response.data);
    //   });
  });
};
