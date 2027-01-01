import {Util} from 'urpay/utils';
import axios from 'axios';
import Env from '../../../env';
import i18n from 'i18next';

const GetTopSellers = async () => {
  // return new Promise((resolve, reject) => {
  //   let searchString = [];
  //   searchString.push({
  //     fieldName: 'topbrand',
  //     condition: 'eq',
  //     value: '1',
  //   });
  //   searchString = Util.Functions.MagentoSearchParser(searchString);
  //   axios
  //     .get(Env.BASE_URL_3 + '/1.0.0/top-brands', {
  //       params: {
  //         searchCriteria: searchString,
  //         pageSize: 10,
  //         fields:
  //           'items[seller_id,banner_pic,shop_title,logo_pic,contact_number,store_id]',
  //       },
  //       headers: {
  //         'X-IBM-Client-Id': Env.XIBMCLIENT_ID,
  //         storeCode: i18n.language === 'ar' ? 'AR' : 'EN',
  //       },
  //     })
  //     .then((response) => {
  //       if (response.data[0].items === null) {
  //         resolve([]);
  //       }
  //       resolve(response.data[0].items);
  //     })
  //     .catch((error) => {
  //       reject(error);
  //     });
  // });
};

export default GetTopSellers;
