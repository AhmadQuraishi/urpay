import {Util} from 'urpay/utils';
import axios from 'axios';
import Env from '../../../env';
import i18n from 'i18next';

const GetMerchantDetails = async (id: string) => {
  return new Promise((resolve, reject) => {
    let searchString = [];
    searchString.push({
      fieldName: 'seller_id',
      condition: 'eq',
      value: id,
    });
    searchString = Util.Functions.MagentoSearchParser(searchString);
    // axios
    //   .get(Env.BASE_URL_3 + '/vendors/1.0.0', {
    //     params: {
    //       searchCriteria: searchString,
    //       fields:
    //         'items[seller_id,banner_pic,shop_title,logo_pic,phone_number,store_id,delivery_fee]',
    //     },
    //     headers: {
    //       'X-IBM-Client-Id': Env.XIBMCLIENT_ID,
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
export default GetMerchantDetails;
