// 1. Import modular SDK function initializers and query methods
import { getAuth } from '@react-native-firebase/auth';
import { 
  getFirestore, 
  collection, 
  doc, 
  query, 
  where, 
  getDocs,
  FirebaseFirestoreTypes // ✅ Import the types namespace instead of DocumentReference
} from '@react-native-firebase/firestore';

import { getCollectionKey } from 'src/database/firestore/util';
import {
  URPAY_CONTACTS_CHAT_COLLECTION,
  URPAY_CONTACTS_CHAT_CONVERSATION_COLLECTION,
  URPAY_CONTACTS_CHAT_MESSAGES_COLLECTION,
  URPAY_CONTACTS_CHAT_PARTICIPANTS_COLLECTION,
  URPAY_CONTACTS_CHAT_USERS_COLLECTION,
} from '../constants';
import { ChatDocumentReference } from '../types';
import AppContext from 'urpay/utils/AppContext';

export const CHAT_CONVERSATIONCOLLECTION_KEY = getCollectionKey(
  URPAY_CONTACTS_CHAT_CONVERSATION_COLLECTION
);

export const CHAT_COLLECTION_KEY = getCollectionKey(
  URPAY_CONTACTS_CHAT_COLLECTION
);

export const CHAT_USERS_COLLECTION_KEY = getCollectionKey(
  URPAY_CONTACTS_CHAT_USERS_COLLECTION
);

// 2. Refactored instances to modern initializers
export const getChatAuth = () => getAuth();
export const getChatFirestore = () => getFirestore();

// 3. Top-level modular collection wrappers
export const getChatConversationRef = () =>
  collection(getChatFirestore(), CHAT_CONVERSATIONCOLLECTION_KEY);

export const getChatUsersDocRef = () =>
  collection(getChatFirestore(), CHAT_USERS_COLLECTION_KEY);

// 4. Subcollection targeting passes parent reference directly to collection()
export const getChatParticipantsRef = (chatRef: ChatDocumentReference) =>
  collection(
    chatRef as unknown as FirebaseFirestoreTypes.DocumentReference, 
    URPAY_CONTACTS_CHAT_PARTICIPANTS_COLLECTION
  );

export const getChatMessagesRef = (chatRef: ChatDocumentReference) =>
  collection(
    chatRef as unknown as FirebaseFirestoreTypes.DocumentReference, 
    URPAY_CONTACTS_CHAT_MESSAGES_COLLECTION
  );

export const getChatDocRefByChatId = (chatId: string) =>
  doc(getChatFirestore(), CHAT_COLLECTION_KEY, chatId);

export const getChatsRef = () =>
  collection(getChatFirestore(), CHAT_COLLECTION_KEY);

// 5. Query migration handling getDocs and query constructs
export const getChatDocRef = async ({
  senderUserUID,
  receiverUID,
}: {
  senderUserUID: string;
  receiverUID: string;
}): Promise<{ data?: any; chatRef: ChatDocumentReference }> => {
  try {
    const baseCollection = collection(getChatFirestore(), CHAT_COLLECTION_KEY);
    
    // Create a sorted key for consistent queries
    const sortedUIDs = [senderUserUID, receiverUID].sort();
    
    // Query with composite key for efficiency
    const q = query(
      baseCollection,
      where('participantIds', '==', sortedUIDs)
    );
    
    const snapshot = await getDocs(q);
    const chatDoc = snapshot.docs[0]; // Should be 0 or 1 result
    
    if (chatDoc) {
      return { data: chatDoc.data(), chatRef: chatDoc.ref };
    }
    
    return { chatRef: doc(baseCollection) };
    
  } catch (error) {
    throw error;
  }
};

export const getCurrentChatAuthUid = (): string | undefined => {
  if (AppContext.get('chat.userUID', true)) {
    const authInstance = getChatAuth();
    return authInstance.currentUser?.uid;
  }
  return;
};
