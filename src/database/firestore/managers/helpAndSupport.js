import {HELP_AND_SUPPORT, CASES} from '../constants';
import {getCollectionData, getSubcollectionData} from '../util';

export const getCategories = async () => {
  try {
    const response = await getCollectionData(HELP_AND_SUPPORT);
    console.log('Categories from firebase =====> : ', response);
    return response;
  } catch (error) {
    console.error('Error fetching categories firebase ========> : ', error);
    return null;
  }
};

export const getCases = async (documentRef) => {
  try {
    // Fetch the sub-collection data directly using the utility function
    const cases = await getSubcollectionData(documentRef, CASES);

    if (cases.length > 0) {
      console.log('Cases from Firestore:', cases);
      return cases;
    }

    console.log('No cases found');
    return [];
  } catch (error) {
    console.error('Error fetching cases from Firestore:', error);
    return [];
  }
};
