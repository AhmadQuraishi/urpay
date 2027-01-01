// @flow
import axios from 'axios';
import Env from '../../../env';
import {RootReducer} from '../../../App';
import GetMagentoToken from './getMagentoToken';
import {Util} from 'urpay/utils';
import {useNavigation} from '@react-navigation/core';
import i18n from 'i18next';

const GetPastOrders = async (incrementId): Promise<any> => {
  const {UserDetails} = RootReducer.getState();

  let token;
  if (UserDetails.marketPlaceToken) {
    token = UserDetails.marketPlaceToken;
  } else {
    token = await GetMagentoToken();
  }

  let searchString = [];
  searchString.push({
    fieldName: 'status',
    condition: 'eq',
    value: 'complete',
  });
  searchString.push({
    fieldName: 'customer_id',
    condition: 'eq',
    value: UserDetails.digitalMagentoCustomerId,
  });
  searchString = Util.Functions.MagentoSearchParser(searchString);

  return new Promise((resolve, reject) => {
    axios;
    // .get(Env.BASE_URL_3 + '/orders/1.0.0', {
    //   params: {
    //     sortOrders:
    //       'eyJzb3J0T3JkZXJzIjogW3siZmllbGQiOiJjcmVhdGVkX2F0IiwiZGlyZWN0aW9uIjoiZGVzYyJ9XX0',
    //     searchCriteria: searchString,
    //     fields:
    //       'items[entity_id,increment_id,state,status,total_item_count,total_qty_ordered,grand_total,order_currency_code,created_at,updated_at,items,extension_attributes,base_subtotal_incl_tax]',
    //   },
    //   headers: {
    //     'X-IBM-Client-Id': Env.XIBMCLIENT_ID,
    //     storeCode: i18n.language === 'ar' ? 'AR' : 'EN',
    //     Authorization: 'Bearer ' + token,
    //   },
    // })
    // .then((response) => {
    //   resolve(response.data.items);
    // })
    // .catch((error) => reject(error));
  });
};

export default GetPastOrders;
