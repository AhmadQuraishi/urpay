import axios from 'axios';
import Env from '../../../env';
import i18n from 'i18next';

const GetCategories = async () => {};
//   return new Promise((resolve, reject) => {
//   //   axios
//   //     .get(
//   //       Env.BASE_URL_3 +
//   //         '/categories/1.0.0?searchCriteria=eyJmaWx0ZXJHcm91cHMiOlt7ImZpbHRlcnMiOlt7ImZpZWxkIjoibGV2ZWwiLCJjb25kaXRpb25UeXBlIjoiZ3RlcSIsInZhbHVlIjoiMiJ9XX0seyJmaWx0ZXJzIjpbeyJmaWVsZCI6ImlzX2FjdGl2ZSIsImNvbmRpdGlvblR5cGUiOiJlcSIsInZhbHVlIjoiMSJ9XX0seyJmaWx0ZXJzIjpbeyJmaWVsZCI6ImNoYW5uZWwiLCJjb25kaXRpb25UeXBlIjoiZmluc2V0IiwidmFsdWUiOiJOZW9sZWFwLVVSUGF5LXdhbGxldC1EaWdpdGFsLVByb2R1Y3RzIn1dfV19=&sortOrders=eyJzb3J0T3JkZXJzIjpbeyJmaWVsZCI6InBvc2l0aW9uIiwiZGlyZWN0aW9uIjoiQVNDIn1dfQ==&fields=items[id,name,custom_attributes]',
//   //       {
//   //         headers: {
//   //           'X-IBM-Client-Id': Env.XIBMCLIENT_ID,
//   //           storeCode: i18n.language === 'ar' ? 'AR' : 'EN',
//   //         },
//   //       }
//   //     )
//   //     .then((response) => {
//   //       resolve(response.data.items);
//   //     })
//   //     .catch((error) => reject(error));
//   // });
// };

export default GetCategories;
