import axios from 'axios';
import Env from '../../../env';
import {Util} from 'urpay/utils';
import i18n from 'i18next';

const getProductDetails = async (sku) => {
  let searchString = [];
  searchString.push({
    fieldName: 'channel',
    condition: 'finset',
    value: 'Neoleap-URPay-wallet-Digital-Products',
  });
  searchString = Util.Functions.MagentoSearchParser(searchString);
  // return new Promise((resolve, reject) => {
  //   axios
  //     .get(Env.BASE_URL_3 + `/products/1.0.0/${sku}`, {
  //       params: {
  //         searchCriteria: searchString,
  //       },
  //       headers: {
  //         'X-IBM-Client-Id': Env.XIBMCLIENT_ID,
  //         storeCode: i18n.language === 'ar' ? 'AR' : 'EN',
  //       },
  //     })
  //     .then((response) => {
  //       resolve(response.data);
  //     })
  //     .catch((error) => reject(error));
  // });
};

export default getProductDetails;
