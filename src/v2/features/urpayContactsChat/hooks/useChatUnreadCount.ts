import React, { useEffect, useRef } from 'react';
import { Util } from 'urpay/utils';
import { ChatParticipant, IChat } from '../types';
import {
  getChatsRef,
  getCurrentChatAuthUid,
} from '../services/firestoreChatCore';
import { DeviceEventEmitter } from 'react-native';
import { 
  query, 
  where, 
  orderBy, 
  limit, 
  getDocs, 
  doc, 
  getDoc 
} from '@react-native-firebase/firestore';

export const useChatUnreadCount = (): number => {
  const [unreadCount, setUnreadCount] = React.useState(0);
  const unreadCountRef = useRef<number>(0);
  const userUID = getCurrentChatAuthUid();

  useEffect(() => {
    // 1. Guard against undefined userUID to satisfy the modular 'doc' method string typing
    if (!userUID) {
      return;
    }

    if (
      !Util.Functions.IsItemEntitled(Util.Constants.ITEM_ENTITLEMENTS.CHAT)
        .entitled
    ) {
      return;
    }
    
    try {
      // 2. Transformed the deprecated method chains into the top-level query configuration
      const chatsQuery = query(
        getChatsRef(),
        where('participantIds', 'array-contains', userUID),
        orderBy('lastMessage.createdAt', 'desc'),
        limit(1)
      );

      getDocs(chatsQuery)
        .then(async (querySnapshot) => {
          try {
            const promises = querySnapshot.docs.map(async (chatDoc) => {
              const chatData = chatDoc.data() as IChat;

              // 3. Isolated path target definition for subcollections
              const participantDocRef = doc(chatDoc.ref, 'participants', userUID);
              const participantSnapshot = await getDoc(participantDocRef);

              // 4. Executed .exists() as a function method to clear the ts(2774) error flag
              if (participantSnapshot.exists()) {
                const data = participantSnapshot.data() as ChatParticipant;
                unreadCountRef.current +=
                  chatData.totalMessagesCount - data.lastSeenCount;
                setUnreadCount(unreadCountRef.current);
              }
            });

            await Promise.all(promises);

          } catch (e) {
            console.log('useChatUnreadCount - error', e);
          }
        });

      // 5. Handled event listener object assignment correctly for clean unmounting
      const subscription = DeviceEventEmitter.addListener('UNREAD_COUNT', () => {
        unreadCountRef.current = 0; 
        setUnreadCount(0);
      });
      
      return () => {
        subscription.remove();
      };
    } catch (e) {
      console.log('error', e);
    }
  }, [userUID]); // 6. Tracks userUID changes to safety re-query if the user profile shifts

  return unreadCount;
};
