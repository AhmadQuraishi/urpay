import {
  getFirestore,
  collection,
  doc,
  getDoc,
} from '@react-native-firebase/firestore';

import Env from 'urpay/env';

import {
  FIREBASE_ERROR_COLLECTION,
  FIREBASE_FAMILY_MISSION_COLLECTION,
  FIREBASE_FAMILY_MISSION_DOC_ID,
  FIREBASE_OB_TRANSACTION_TYPE_DOC_ID,
  FIREBASE_STARTUP_MODAL_COLLECTION,
  FIREBASE_TRANSACTIONS_GAME_COLLECTION,
  WHATS_NEW_UPDATE_APP,
} from '../constants';
import {
  getCollectionData,
  getDocumentData,
  listenToDocumentData,
} from '../util';
const db = getFirestore();
export const getAppUpdateWhatsNewList = async () => {
  try {
    const response = await getCollectionData(WHATS_NEW_UPDATE_APP);
    return response;
  } catch {
    return null;
  }
};

export const getFamilyMission = async () => {
  try {
    const result = await getDocumentData(
      FIREBASE_FAMILY_MISSION_COLLECTION,
      FIREBASE_FAMILY_MISSION_DOC_ID
    );
    if (result) {
      return result?.data();
    }
  } catch {}
  return null;
};

export const getStartupModal = async () => {
  try {
    const result = await getDoc(
      doc(
        db,
        FIREBASE_STARTUP_MODAL_COLLECTION,
        Env.FIREBASE_START_UP_MARKETING_BANNER_MODAL_DOC_ID
      )
    );
    if (result) {
      const ss = result?.data();
      return ss;
    }
  } catch (e) {}
  return null;
};

export const listenToObTransactionTypeConfig = (onNext, onError) => {
  return listenToDocumentData(
    FIREBASE_TRANSACTIONS_GAME_COLLECTION,
    FIREBASE_OB_TRANSACTION_TYPE_DOC_ID,
    (snapshot) => onNext(snapshot?.data() || null),
    (error) => {
      console.error(error);
      onError?.(error);
    }
  );
};

export const getErrorsConfig = async () => {
  try {
    return await getCollectionData(FIREBASE_ERROR_COLLECTION, false);
  } catch (error) {
    console.error('❌ Error fetching error messages:', error);
  }
  return {};
};
