/**
 * Firebase Controller for Gift Types
 * Handles fetching gift types and themes from Firebase
 */

import type {GiftGallaryType} from '../apis/types';
import _ from 'lodash';
import remoteConfig from 'urpay/utils/remoteConfig';

// Serialize cyclic structures from Firebase
function removeCircularReferences(data: any, seen = new WeakSet()): any {
  if (typeof data !== 'object' || data === null) {
    return data;
  }
  if (seen.has(data)) {
    return null;
  }
  seen.add(data);

  if (Array.isArray(data)) {
    return data.map((item) => removeCircularReferences(item, seen));
  }

  const newObj: any = {};
  for (const key in data) {
    newObj[key] = removeCircularReferences(data[key], seen);
  }
  return newObj;
}

/**
 * Fetch gift types and themes from Firebase
 * Following the controller pattern as requested by the user
 */
export const getGiftTypesFromFirebase = async (): Promise<
  GiftGallaryType[]
> => {
  try {
    // const user = await firestore()
    //   .collection(Env.FIREBASE_COLLECTION.trim())
    //   .doc(Env.FIREBASE_DOC_KEY)
    //   .get();
    const user = await remoteConfig.getGiftGallaryConfig();

    const cleanedData: GiftGallaryType[] = removeCircularReferences(user);

    // Filter themes where themeEnabled is true, and remove objects with no themes left
    const filteredData = cleanedData
      .map((item) => ({
        ...item,
        themes: _.filter(item.themes, (theme) => theme.themeEnabled),
      }))
      .filter((item) => item.themes.length > 0)
      .filter((items) => items.giftTypeEnabled);

    let giftTypes = filteredData;

    giftTypes = _.orderBy(
      giftTypes,
      [(item) => parseInt(item?.order, 2)],
      ['asc']
    );

    return giftTypes || [];
  } catch (error) {
    console.error('❌ Error fetching gift gallary from Firebase:', error);
    return [];
  }
};
