import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import {getCollectionKey} from 'src/database/firestore/util';
import {
  URPAY_CONTACTS_CHAT_COLLECTION,
  URPAY_CONTACTS_CHAT_CONVERSATION_COLLECTION,
  URPAY_CONTACTS_CHAT_MESSAGES_COLLECTION,
  URPAY_CONTACTS_CHAT_PARTICIPANTS_COLLECTION,
  URPAY_CONTACTS_CHAT_USERS_COLLECTION,
} from '../constants';
import {ChatDocumentReference} from '../types';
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
// Chat runs against the dedicated urpay-sit Firebase project on both platforms
// so iOS and Android testers share the same chat data. The app's own default
// Firebase project (urpay-np101) is left untouched for everything else.
// const CHAT_V2_SIT_APP_NAME = 'CHAT_V2_SIT';
// const CHAT_V2_SIT_SHARED_OPTIONS = {
//   projectId: 'urpay-sit',
//   messagingSenderId: '738251883793',
//   storageBucket: 'urpay-sit.appspot.com',
//   databaseURL: 'https://urpay-np-sit.firebaseio.com/',
// };

// appId and apiKey are per-platform: Firebase rejects an app id whose platform
// segment does not match the running platform.
// const CHAT_V2_SIT_PLATFORM_OPTIONS = {
//   ios: {
//     appId: '1:738251883793:ios:427e452906b188abd138b0',
//     apiKey: 'AIzaSyA83iiJYRkV3-4P28fcaEBqQ46HID8Tfe4',
//   },
//   android: {
//     appId: '1:738251883793:android:e7d99eaf73c1a492d138b0',
//     apiKey: 'AIzaSyBaMKSiu53lbP9HuOyAVdtr_QDEJZmPaPs',
//   },
// };

// const getChatFirebaseOptions = () => {
//   const platformOptions =
//     Platform.OS === 'ios'
//       ? CHAT_V2_SIT_PLATFORM_OPTIONS.ios
//       : CHAT_V2_SIT_PLATFORM_OPTIONS.android;

//   if (!platformOptions.appId || !platformOptions.apiKey) {
//     throw new Error(
//       `Chat Firebase app is not configured for ${Platform.OS}. Set appId and apiKey in CHAT_V2_SIT_PLATFORM_OPTIONS.`
//     );
//   }

//   return {...CHAT_V2_SIT_SHARED_OPTIONS, ...platformOptions};
// };

// let chatAppInitialization: Promise<any> | null = null;

// export const ensureChatFirebaseApp = async () => {
//   try {
//     // return firebase.app(CHAT_V2_SIT_APP_NAME);

//     return firebase.app()
//   } catch {
//     if (!chatAppInitialization) {
//       chatAppInitialization = firebase
//         .initializeApp(getChatFirebaseOptions(), CHAT_V2_SIT_APP_NAME)
//         .catch((error) => {
//           chatAppInitialization = null;
//           throw error;
//         });
//     }
//     return chatAppInitialization;
//   }
// };

// export const getChatFirebaseApp = () => {
//   try {
//     return firebase.app(CHAT_V2_SIT_APP_NAME);
//   } catch {
//     return auth().app;
//   }
// };

export const getChatAuth = () => auth();
export const getChatFirestore = () => firestore();
export const getChatConversationRef = () =>
  getChatFirestore().collection(CHAT_CONVERSATIONCOLLECTION_KEY);
export const getChatUsersDocRef = () =>
  getChatFirestore().collection(CHAT_USERS_COLLECTION_KEY);
export const getChatParticipantsRef = (chatRef: ChatDocumentReference) =>
  chatRef.collection(URPAY_CONTACTS_CHAT_PARTICIPANTS_COLLECTION);
export const getChatMessagesRef = (chatRef: ChatDocumentReference) =>
  chatRef.collection(URPAY_CONTACTS_CHAT_MESSAGES_COLLECTION);
export const getChatDocRefByChatId = (chatId: string) =>
  getChatFirestore().collection(CHAT_COLLECTION_KEY).doc(chatId);
export const getChatsRef = () =>
  getChatFirestore().collection(CHAT_COLLECTION_KEY);
export const getChatDocRef = async ({
  senderUserUID,
  receiverUID,
}: {
  senderUserUID: string;
  receiverUID: string;
}) => {
  console.log(
    '🚀 ~ getChatDocRef ~ senderUserUID,receiverUID:',
    senderUserUID,
    receiverUID
  );
  const snapshot = await getChatFirestore()
    .collection(CHAT_COLLECTION_KEY)
    .where('participantIds', 'array-contains', senderUserUID)
    .get();

  const chatDoc = snapshot.docs.find((doc) =>
    doc.data().participantIds?.includes(receiverUID)
  );

  if (chatDoc) return {data: chatDoc.data(), chatRef: chatDoc.ref};
  else
    return {chatRef: getChatFirestore().collection(CHAT_COLLECTION_KEY).doc()};
};

export const getCurrentChatAuthUid = (): string | undefined => {
  const uid =
    getChatAuth().currentUser?.uid || AppContext.get('chat.userUID', true);
  return uid;
};
