import {
  query,
  where,
  orderBy,
  limit,
  onSnapshot,
  getDocs,
  getDoc,
  doc,
  collection,
  FirebaseFirestoreTypes
} from '@react-native-firebase/firestore';

import {
  ChatDocumentReference,
  ChatMessageDoc,
  ChatParticipant,
  ChatUser,
  IChat,
} from '../types';
import {
  getChatParticipantsRef,
  getChatsRef,
  getChatUsersDocRef,
  getChatConversationRef,
} from './firestoreChatCore';
import { stringMd5 } from 'react-native-quick-md5';
import {
  URPAY_CONTACTS_CHAT_CONVERSATION_MESSAGES_COLLECTION,
  URPAY_CONTACTS_CHAT_MESSAGES_COLLECTION,
} from '../constants';

export const subscribeMyChats = (
  userUID: string,
  onChange: (chats: IChat[]) => void
) => {
  if (!userUID) {
    onChange([]);
    return () => null;
  }

  // 1. Replaced the chained helper methods with the top-level modular query function
  const chatsQuery = query(
    getChatsRef(),
    where('participantIds', 'array-contains', userUID),
    orderBy('lastMessage.createdAt', 'desc'),
    limit(20)
  );

  // 2. Converted the inline listener hook into a top-level functional onSnapshot() callback
  return onSnapshot(chatsQuery, (snapshot) => {
    const docs = snapshot?.docs || [];
    void Promise.all(
      docs.map(async (chatDoc) => {
        const chatRef = chatDoc.ref;
        const chat = chatDoc.data();
        try {
          // 3. Changed .get() subcollection references to modular getDocs()
          const participantsDocs = await getDocs(getChatParticipantsRef(chatRef));
          
          const participants = participantsDocs.docs.reduce(
            (acc, participantDoc) => {
              const key = participantDoc.id === userUID ? 'sender' : 'receiver';
              acc[key] = participantDoc.data();
              return acc;
            },
            {} as Record<'sender' | 'receiver', any>
          );

          return {
            ...chat,
            participants,
            chatRef,
          } as IChat;
        } catch {
          return chat;
        }
      })
    ).then((mappedChats) => {
      const chats = mappedChats.filter((chat) =>
        chat && chat.participantIds && chat.participantIds.includes(userUID)
      );
      onChange(chats as IChat[]);
    });
  });
};

export const subscribeChat = ({
  chatRef,
  onChatChange,
  onReceiverParticipantChange,
  receiverUserUID,
}: {
  chatRef: ChatDocumentReference;
  onChatChange: (chat: IChat | null) => void;
  onReceiverParticipantChange: (receiverParticipant: ChatParticipant) => void;
  receiverUserUID: string;
}) => {
  let latestChat: IChat | null = null;

  // 4. Top-level onSnapshot for direct document tracking links
  const unsubChat = onSnapshot(
    chatRef as unknown as FirebaseFirestoreTypes.DocumentReference, 
    (snapshot) => {
      // Satisfying validation constraints by evaluating exists() as a runtime method
      if (!snapshot?.exists()) {
        return;
      }
      latestChat = snapshot.data() as IChat;
      onChatChange(latestChat);
    }
  );

  // 5. Targeting a nested subcollection document via path mapping in doc()
  const receiverParticipantRef = doc(getChatParticipantsRef(chatRef), receiverUserUID);
  
  const unsubParticipants = onSnapshot(receiverParticipantRef, (snapshot) => {
    if (!snapshot?.exists()) {
      return;
    }
    onReceiverParticipantChange(snapshot.data() as ChatParticipant);
  });

  return () => {
    unsubChat();
    unsubParticipants();
  };
};

export const subscribeMessages = ({
  chatRef,
  onChange,
}: {
  chatRef: ChatDocumentReference;
  onChange: (messages: ChatMessageDoc[]) => void;
}) => {
  // 6. Changed subcollection exploration routes away from parent instance object chains
  const messagesCollection = collection(
    chatRef as unknown as FirebaseFirestoreTypes.DocumentReference, 
    URPAY_CONTACTS_CHAT_MESSAGES_COLLECTION
  );
  
  const messagesQuery = query(
    messagesCollection,
    orderBy('createdAt', 'desc'),
    limit(1)
  );

  return onSnapshot(messagesQuery, (snapshot) => {
    const docs = snapshot?.docs || [];
    console.log('docs>>>>>', docs);
    const messages = docs.map((messageDoc) => ({ id: messageDoc.id, ...messageDoc.data() }));
    onChange(messages as ChatMessageDoc[]);
  });
};

export const loadMessages = async ({
  all = false,
  chatRef,
}: {
  all: Boolean;
  chatRef: ChatDocumentReference;
}): Promise<ChatMessageDoc[]> => {
  const messagesCollection = collection(
    chatRef as unknown as FirebaseFirestoreTypes.DocumentReference, 
    URPAY_CONTACTS_CHAT_MESSAGES_COLLECTION
  );

  const messagesQuery = query(
    messagesCollection,
    orderBy('createdAt', 'desc'),
    limit(all ? 300 : 50)
  );

  // 7. Replaced the chained collection .get() call with standalone getDocs() execution
  const messagesData = await getDocs(messagesQuery);

  const messages = messagesData.docs.map((messageDoc) => ({
    id: messageDoc.id,
    ...messageDoc.data(),
  }));

  return messages as ChatMessageDoc[];
};

const findChatUserByUserUID = async (userUID: string) => {
  const userQuery = query(
    getChatUsersDocRef(),
    where('userUID', '==', userUID),
    limit(1)
  );
  
  const snapshot = await getDocs(userQuery);
  return snapshot.empty ? null : snapshot.docs[0];
};

const findChatUserByMobile = async (mobileHashed: string) => {
  const mobileQuery = query(
    getChatUsersDocRef(),
    where('mobile', '==', mobileHashed),
    orderBy('createdAt', 'desc'),
    limit(1)
  );

  const snapshot = await getDocs(mobileQuery);
  return snapshot.empty ? null : snapshot.docs[0];
};

export const getChatUserByUserUID = async (
  userUID: string
): Promise<ChatUser> => {
  const userDoc = await findChatUserByUserUID(userUID);
  return userDoc?.data() as ChatUser;
};

export const getChatUserByMobile = async (
  mobile: string
): Promise<ChatUser> => {
  const mobileHashed = stringMd5(mobile);
  const userDoc = await findChatUserByMobile(mobileHashed);
  return userDoc?.data() as ChatUser;
};

export const loadChatConversation = async () => {
  // 8. Swapped out chained getChatConversationRef().doc().get() with clean doc() / getDoc() combo
  const conversationDocRef = doc(
    getChatConversationRef(), 
    URPAY_CONTACTS_CHAT_CONVERSATION_MESSAGES_COLLECTION
  );
  
  const chatConversationData = await getDoc(conversationDocRef);
  return chatConversationData.data();
};
