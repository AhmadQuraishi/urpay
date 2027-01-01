import React, {useEffect, useRef} from 'react';
import {Util} from 'urpay/utils';
import {ChatParticipant, IChat} from '../types';
import {
  getChatsRef,
  getCurrentChatAuthUid,
} from '../services/firestoreChatCore';
import {DeviceEventEmitter} from 'react-native';
import {useSelector} from 'react-redux';
import {getUserDetails} from 'urpay/redux/redux.selectors';

export const useChatUnreadCount = (): number => {
  const [unreadCount, setUnreadCount] = React.useState(0);
  const unreadCountRef = useRef<number>(0);
  const userUID = getCurrentChatAuthUid();
  const userDetails = useSelector(getUserDetails);

  useEffect(() => {
    let unsubscribeChats: any = null;
    let unsubscribeEmitter: any = null;

    if (
      !Util.Functions.IsItemEntitled(Util.Constants.ITEM_ENTITLEMENTS.CHAT)
        .entitled
    ) {
      return;
    }
    try {
      unsubscribeChats = getChatsRef()
        .where('participantIds', 'array-contains', userUID)
        .orderBy('lastMessage.createdAt', 'desc')
        .limit(1)
        .onSnapshot(async ({docs}) => {
          try {
            docs.map(async (doc) => {
              const chat = doc;

              const chatData = chat.data() as IChat;

              const participantSnapshot = await chat.ref
                .collection('participants')
                .doc(userUID)
                .get();

              const data = participantSnapshot.data() as ChatParticipant;
              unreadCountRef.current +=
                chatData.totalMessagesCount - data.lastSeenCount;
              setUnreadCount(unreadCountRef.current);
            });
          } catch (e) {
            console.log('useChatUnreadCount - error', e);
          }
        });

      unsubscribeEmitter = DeviceEventEmitter.addListener(
        'UNREAD_COUNT',
        () => {
          setUnreadCount(0);
        }
      );
    } catch (e) {
      console.log('error', e);
    }

    return () => {
      try {
        unsubscribeEmitter?.remove();
        unsubscribeChats?.();
      } catch {}
    };
  }, [setUnreadCount, userDetails]);

  return unreadCount;
};
