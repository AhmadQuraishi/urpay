// @flow
import {Util} from 'urpay/utils';
import axios from 'axios';
import Env from '../../../env';
import i18n from '../../i18next/i18n';

export type getProductsRes = {
  name: string,
  sku: string,
  price: number,
  image: string,
  customAttributes: string,
}[];

const productsBySellerURL = (sellerId) => {
  return '';
  // Env.BASE_URL_3 + `/product/1.0.0/merchants/${sellerId}/products`;
};
const productsListURL = '';
// Env.BASE_URL_3 + '/search-product/v2';
const GetProductsList = async (
  search?: {
    name: string,
    sku: string,
    currentPage?: number,
    pageSize?: number,
    categoryId: number,
    sortOrder: string,
    bestSeller: boolean,
    minPrice: number,
    maxPrice: number,
    relativeProduct?: {
      fieldName: string,
      value: number,
      merchantId: string,
    },
  },
  sellerId?: string
) => {
  return new Promise((resolve, reject) => {
    let searchString = [];
    if (search) {
      if (search.name) {
        searchString.push({
          fieldName: 'search_term',
          //condition: 'like',
          value: search.name,
        });
      }
      if (search.sku) {
        searchString.push({
          fieldName: 'sku',
          value: search.sku,
        });
      }
      if (search.categoryId) {
        searchString.push({
          fieldName: 'category_ids',
          condition: 'in',
          value: search.categoryId,
        });
      }
      if (search.relativeProduct) {
        searchString.push({
          fieldName: search.relativeProduct.fieldName,
          condition: 'eq',
          value: search.relativeProduct.value,
        });

        searchString.push({
          fieldName: 'seller_id',
          condition: 'eq',
          value: search.relativeProduct.merchantId,
        });
      }

      if (search.bestSeller) {
        searchString.push({
          fieldName: 'bestseller',
          condition: 'eq',
          value: '1',
        });
      }
      if (search.minPrice) {
        searchString.push({
          fieldName: 'price.from',
          value: search.minPrice,
        });
      }
      if (search.maxPrice) {
        searchString.push({
          fieldName: 'price.to',
          value: search.maxPrice,
        });
      }
    }
    searchString.push({
      fieldName: 'status',
      condition: 'eq',
      value: '1',
    });
    searchString.push({
      fieldName: 'channel',
      condition: 'finset',
      value: 'Neoleap-URPay-wallet-Digital-Products',
    });
    if (search?.bestSeller) {
      searchString.push({
        fieldName: 'visibility',
        condition: 'in',
        value: '4,2',
      });
    } else {
      searchString.push({
        fieldName: 'visibility',
        condition: 'eq',
        value: '4',
      });
    }
    let sortOrdersString = {
      sortOrders: [
        {
          field: 'price',
          direction: search?.sortOrder,
        },
      ],
    };

    searchString = Util.Functions.MagentoSearchParser(searchString);
    axios
      .get(
        sellerId
          ? productsBySellerURL(sellerId)
          : `${productsListURL}?searchCriteria=${searchString}`,
        {
          params: {
            pageSize: search?.pageSize ? search.pageSize : 20,
            elasticSearch: 'Y',
            requestName: search?.name
              ? 'quick_search_container'
              : 'advanced_search_container',
            // fields:
            //   'items[id,name,sku,price,extension_attributes,media_gallery_entries,custom_attributes],search_criteria,total_count',
            ...(search?.sortOrder
              ? {
                  sortOrders: Util.Functions.Base64Converter(
                    JSON.stringify(sortOrdersString)
                  ),
                }
              : {}),
            ...(search?.currentPage
              ? {
                  currentPage: search.currentPage,
                }
              : {}),
            fields:
              'items[id,name,sku,price,custom_attributes,media_gallery_entries],search_criteria,total_count',
          },
          paramsSerializer: (params) => {
            return Object.keys(params)
              .map((key) => {
                if (key === 'sortOrders') {
                  return `${key}=${params[key]}`;
                }
                return `${key}=${encodeURIComponent(params[key])}`;
              })
              .join('&');
          },
          headers: {
            // 'X-IBM-Client-Id': Env.XIBMCLIENT_ID,
            storeCode: i18n.language === 'ar' ? 'AR' : 'EN',
          },
        }
      )
      .then((response) => {
        let products: getProductsRes;
        let resDate = sellerId ? response.data : response.data.items;
        products = resDate.map((item) => ({
          name: item.name,
          sku: item.sku,
          price: item.price,
          image: sellerId
            ? item.merchant.logo_pic
            : item.custom_attributes.find((el) => el.attribute_code == 'image')
                ?.value,
          customAttributes: item.custom_attributes
            ? item.custom_attributes
            : undefined,
          specialPrice: item.custom_attributes.find(
            (el) => el.attribute_code == 'special_price'
          )?.value,
        }));
        if (products === null) {
          resolve([]);
        }
        resolve(products);
      })
      .catch((error) => {
        const params = new URLSearchParams(error.config.params).toString();
        console.log(
          `axios full url catch error: ${error.config.url}?${params}`
        );
        reject(error);
      });
  });
};

export default GetProductsList;
