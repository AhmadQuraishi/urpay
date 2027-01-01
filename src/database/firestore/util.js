import {
  getFirestore,
  collection,
  doc,
  getDocs,
  getDoc,
  onSnapshot,
} from '@react-native-firebase/firestore';
import { PRODUCTION_POSTFIX, SIT_POSTFIX } from './constants';
import Env from 'urpay/env';

const db = getFirestore();
const isProduction = !Env.BASE_URL_1?.includes('sit');

export const getCollectionKey = (key) => {
  const character = key.includes('-') ? '-' : '_';
  return `${key}${character}${isProduction ? PRODUCTION_POSTFIX : SIT_POSTFIX}`;
};

export const getCollectionData = async (
  collectionKey,
  withDocumentRef = true
) => {
  const collKey = getCollectionKey(collectionKey);

  const snapshot = await getDocs(collection(db, collKey));
  return snapshot.docs.map((docSnapshot) => ({
    id: docSnapshot.id,
    ...docSnapshot.data(),
    documentRef: withDocumentRef ? docSnapshot.ref : null,
  }));
};

export const getDocumentData = (collectionKey, docId) => {
  const collKey = getCollectionKey(collectionKey);

  if (!docId) return getCollectionData(collKey);
  return getDoc(doc(db, collKey, docId));
};

export const listenToDocumentData = (collectionKey, docId, onNext, onError) => {
  const collKey = getCollectionKey(collectionKey);

  return onSnapshot(doc(db, collKey, docId), onNext, onError);
};

export const getSubcollectionData = async (documentRef, subcollectionKey) => {
  if (!documentRef || !subcollectionKey) {
    throw new Error('Missing required parameters');
  }

  try {
    const subcollectionSnapshot = await getDocs(
      collection(documentRef, subcollectionKey)
    );

    // Check if the subcollection is empty
    if (subcollectionSnapshot.empty) {
      console.log('Subcollection is empty');
      return [];
    }

    console.log('Subcollection:', subcollectionSnapshot);
    return (
      subcollectionSnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
        documentRef: doc.ref,
      })) || []
    );
  } catch (error) {
    console.error('Error fetching Subcollection:', error);
    return [];
  }
};
