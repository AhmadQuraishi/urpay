import { doc, increment, serverTimestamp, setDoc, writeBatch, } from '@react-native-firebase/firestore';
import { stringMd5 } from 'react-native-quick-md5';
import i18n from 'src/i18next/i18n';
import AppContext from 'urpay/utils/AppContext';
import {
  findContactByPhoneNumber,
  getContactDisplayName,
  maskDisplayName,
  normalizeChatUserId,
} from '../utils/chat';
import {
  getChatAuth,
  getChatDocRef,
  getChatFirestore,
  getChatMessagesRef,
  getChatParticipantsRef,
  getChatUsersDocRef,
  getCurrentChatAuthUid,
} from './firestoreChatCore';
import {
  getChatUserByMobile,
  getChatUserByUserUID,
} from './firestoreChatSubscriptions';
import {
  ChatContact,
  ChatDocumentReference,
  ChatMessageDoc,
  ChatParticipant,
  ChatUser,
  IConversation,
} from '../types';



/**
 * Builds a unique, lexicographically sorted ID string combining direct messaging pairs.
 */
export const buildChatId = (firstId: string, secondId: string): string => {
  const normalizedFirst = normalizeChatUserId(firstId);
  const normalizedSecond = normalizeChatUserId(secondId);

  return normalizedFirst < normalizedSecond
    ? `${normalizedFirst}-${normalizedSecond}`
    : `${normalizedSecond}-${normalizedFirst}`;
};


export const getOrCreateChat = async (
  sender: ChatContact,
  receiver: ChatContact
): Promise<{
  chatRef: ChatDocumentReference;
  senderUserUID: string;
  receiverUID: string;
}> => {
  const senderMobile = normalizeChatUserId(sender.mobile);
  const receiverMobile = normalizeChatUserId(receiver.mobile);

  if (!senderMobile || !receiverMobile) {
    throw new Error('Chat user id is invalid');
  }

  const receiverUser = await getChatUserByMobile(receiverMobile);
  if (!receiverUser) {
    throw new Error('Receiver not found');
  }

  const senderUserUID = sender.userUID;
  const receiverUID = receiverUser.userUID;

  if (!senderUserUID || !receiverUID) {
    throw new Error('Selected contact is not found');
  }

  const senderChatUser = await getChatUserByUserUID(senderUserUID);
  const { chatRef, data } = await getChatDocRef({ senderUserUID, receiverUID });
  const now = serverTimestamp();

  try {
    if (!data) {
      await setDoc(chatRef, {
        participantIds: [senderUserUID, receiverUID].sort(),
        status: 'Open',
        createdAt: now,
        updatedAt: now,
        lastMessageAt: null,
        totalMessagesCount: 0,
        lastMessageText: '',
        lastMessageSenderId: '',
      });

      const batch = writeBatch(getChatFirestore());
      const isDisplayEnabled = senderChatUser?.chat?.enableDisplayName;
      const finalSenderName = !isDisplayEnabled 
        ? maskDisplayName(sender.name) 
        : sender.name;

      const participantsPath = getChatParticipantsRef(chatRef).path;
      const senderRef = doc(getChatFirestore(), `${participantsPath}/${senderUserUID}`);
      const receiverRef = doc(getChatFirestore(), `${participantsPath}/${receiverUID}`);

      batch.set(senderRef, {
        userUID: senderUserUID,
        name: finalSenderName,
        avater: sender.avater,
        mobile: senderMobile,
        lastSeenAt: now,
        lastSeenCount: 0,
      });

      batch.set(receiverRef, {
        userUID: receiverUID,
        name: receiver.name,
        avater: receiver.avater,
        mobile: receiverMobile,
        lastSeenAt: null,
        lastSeenCount: 0,
      });

      await batch.commit();
    }

    return { chatRef, senderUserUID, receiverUID };
  } catch (error: any) {
    console.log('Firestore Error:', error.message || error);
    throw error;
  }
};


/**
 * Updates channel snapshot read thresholds using an independent database read transaction.
 */
export const markChatSeen = async (
  chatRef: ChatDocumentReference,
  userUID: string
) => {
  const snap = await chatRef.get();
  if (!snap.exists) {
    return;
  }

  const total = snap.data()?.totalMessagesCount || 0;
  const participantRef = getChatParticipantsRef(chatRef).doc(userUID);
  const now = serverTimestamp();

  await participantRef.update({
    lastSeenAt: now,
    lastSeenCount: total,
  });
};

/**
 * Synchronizes layout configurations dynamically to match local phone data assets.
 */
export const updateReceiverNameToMyContactName = async (
  chatRef: ChatDocumentReference,
  receiverUserUID: string
) => {
  const snap = await chatRef.get();
  if (!snap.exists) {
    return;
  }

  const participantRef = getChatParticipantsRef(chatRef).doc(receiverUserUID);
  const receiverParticipant = await participantRef.get();
  if (!receiverParticipant.exists) return;

  const receiverParticipantData = receiverParticipant.data() as ChatParticipant;
  const receiverContact = await findContactByPhoneNumber(
    receiverParticipantData.mobile
  );

  if (!receiverContact) return;

  const receiverDisplayName = getContactDisplayName(receiverContact);
  if (receiverParticipantData.name !== receiverDisplayName) {
    await participantRef.update({
      name: receiverDisplayName,
    });
  }
};

/**
 * Sets push notification bypass permissions configurations for accounts.
 */
export const setChatMuted = async (userId: string, muted: boolean) => {
  const normalizedUserId = normalizeChatUserId(userId);
  if (!normalizedUserId) {
    return;
  }

  await getChatUsersDocRef().doc(normalizedUserId).update({
    'chat.enablePushNotification': !muted,
    updatedAt: serverTimestamp(),
  });
};

/**
 * Pushes raw text messages cleanly using combined batched transactions.
 */
export const sendTextMessage = async ({
  chatRef,
  text,
  receiverChatUser,
  senderChatUser,
  conversation,
  name,
  mobile,
}: {
  chatRef: ChatDocumentReference;
  text: string;
  receiverChatUser: ChatUser;
  senderChatUser: ChatUser;
  conversation: IConversation;
  name?: string;
  mobile?: string;
}) => {
  const cleanText = text.trim();
  if (!cleanText) {
    throw new Error('Message text is empty');
  }

  const senderUserUID = getCurrentChatAuthUid();
  if(!senderUserUID) return 
  const messageRef = getChatMessagesRef(chatRef).doc();
  const now = serverTimestamp();

  const message: ChatMessageDoc = {
    id: messageRef.id,
    userUID: senderUserUID,
    text: cleanText,
    type: 'text',
    createdAt: now,
    conversation,
  };

  const batch = getChatFirestore().batch();

  batch.set(messageRef, message);
  batch.update(chatRef, {
    updatedAt: now,
    totalMessagesCount: increment(1),
    lastMessageAt: now,
    lastMessageText: cleanText,
    lastMessageSenderId: senderUserUID,
    lastMessage: {
      ...message,
      receiverChatUser,
      senderChatUser,
      name: name || null,
      mobile: mobile || null,
    },
  });

  await batch.commit();
};

/**
 * Handles account provision cycles, pushes token changes, or recreates anonymous profiles.
 */
export const addChatUser = async ({
  mobile,
  pushToken,
  userUID,
}: {
  mobile: string;
  pushToken: string | null;
  userUID: string;
}) => {
  const normalizedPhone = normalizeChatUserId(mobile);
  if (!normalizedPhone) {
    throw new Error('Phone number is invalid');
  }

  const mobileHash = stringMd5(normalizedPhone);
  const existingUser = await getChatUserByUserUID(userUID);
  const now = serverTimestamp()
  const addUserDoc = async (targetUID: string) => {
    const docRef = getChatUsersDocRef().doc(targetUID);
    await docRef.set({
      userUID: targetUID,
      pushNotificationToken: pushToken ?? null,
      chat: {
        enable: true,
        enableLastSeen: true,
        enableOnlineStatus: true,
        enableMessageReadStatus: true,
        enableMessageDeliveryStatus: true,
        enablePushNotification: true,
        enableDisplayName: false,
      },
      avatar: null,
      mobile: mobileHash,
      deleted: false,
      createdAt: now,
      updatedAt: now,
      deletedAt: null,
      lang: i18n.language || 'en',
    });
  };

  // Scenario A: Brand New System Entity
  if (!existingUser) {
    await addUserDoc(userUID);
    return;
  }

  // Scenario B: Push Hardware Token Sync Changes
  const isSamePhone = existingUser.mobile === mobileHash;
  const isNewToken = existingUser.pushNotificationToken !== pushToken;

  if (isSamePhone && isNewToken) {
    await getChatUsersDocRef()
      .doc(existingUser.userUID)
      .update({
        pushNotificationToken: pushToken ?? null,
        updatedAt: now,
      });
    return;
  }

  // Scenario C: Phone Number Changes -> Reset and Shift Authentication Identities
  if (!isSamePhone) {
    const chatAuth = getChatAuth();
    
    await chatAuth.signOut();
    const credential = await chatAuth.signInAnonymously();
    const newUID = credential.user.uid;
    
    await addUserDoc(newUID);
    AppContext.put('chat.userUID', newUID, true, false);
  }
};
