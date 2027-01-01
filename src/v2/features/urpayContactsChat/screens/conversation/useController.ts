import React, {useCallback, useEffect, useRef} from 'react';
import moment from 'moment';
import {
  useFocusEffect,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import {AppState} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import i18n from 'src/i18next/i18n';
import {SetToast} from 'urpay/redux/redux.actions';
import {getUserMobile, getUserConsumerName} from 'urpay/redux/redux.selectors';
import {
  getChatUserByUserUID,
  loadMessages,
  markChatSeen,
  sendTextMessage,
  subscribeChat,
  subscribeMessages,
  updateReceiverNameToMyContactName,
} from '../../services';
import {ChatMessageDoc, ChatParticipant, IConversation} from '../../types';
import {getCurrentChatAuthUid} from '../../services/firestoreChatCore';
import { FirebaseFirestoreTypes } from '@react-native-firebase/firestore';

export const useController = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const dispatch = useDispatch();
  const {chatId, chatRef, contact} = route.params;
  const userUID = getCurrentChatAuthUid();
  const userMobile = useSelector(getUserMobile);
  const userName = useSelector(getUserConsumerName);
  const senderName = userName?.en || userName?.ar;
  const [chat, setChat] = React.useState<any>(null);
  const [receiverParticipant, setReceiverParticipant] =
    React.useState<ChatParticipant>();
  const [messages, setMessages] = React.useState<ChatMessageDoc[] | null>(null);
  const messagesMapRef = useRef<ChatMessageDoc[]>([]).current;
  const messagesRef = useRef<ChatMessageDoc[]>([]).current;
  const locadingRef = useRef<boolean>(true);
  const [receiverChatSettings, setReceiverChatSettings] =
    React.useState<any>(null);
  const [senderChatSettings, setSenderChatSettings] = React.useState<any>(null);
  const [inputText, setInputText] = React.useState('');
  // const [messagesLoaded, setMessagesLoaded] = React.useState(false);

  const onMessagesAdded = useCallback(
    (newMessages: ChatMessageDoc[]) => {
      try {
        newMessages.forEach((message) => {
          try {
            //  console.log('==emad==', "new message", message);
            const isAlreadyAdded = messagesMapRef[message.id];
            if (isAlreadyAdded) {
              const messageIndex = messagesRef.findIndex(
                (m) => m.id === message.id
              );
              messagesRef[messageIndex] = message;
            } else {
              messagesRef.unshift(message);
            }
            messagesMapRef[message.id] = message;
          } catch (e) {
            // console.log('==emad==', "onMessagesAdded.error", { e })
          }
        });
        // console.log('==emad==', "after", { newMessages, messagesRef });
        setMessages([...messagesRef]);
      } catch (e) {
        // console.log('==emad==', "onMessagesAdded.error", { e })
      }
    },

    [setMessages]
  );

  useEffect(() => {
    (async () => {
      locadingRef.current = true;
      try {
        const loadedMessages = await loadMessages({
          chatRef,
          all: false,
        });
        loadedMessages.map((message) => {
          messagesMapRef[message.id] = message;
        });
        messagesRef.push(...loadedMessages);
        setMessages(loadedMessages);

        setReceiverChatSettings(await getChatUserByUserUID(contact.userUID));
        setSenderChatSettings(await getChatUserByUserUID(userUID as string));
      } catch (e) {
        // console.log('==emad==', "loadMessages.error", { e })
      } finally {
        locadingRef.current = false;
      }
    })();
  }, []);

  useEffect(() => {
    if (!userUID) return;
    const unsubChat = subscribeChat({
      chatRef,
      receiverUserUID: contact.userUID,
      onChatChange: (next) => setChat(next),
      onReceiverParticipantChange: (rp) => setReceiverParticipant(rp),
    });
    const unsubMessages = subscribeMessages({
      chatRef,
      onChange: (nextMessages) => {
        if (!locadingRef.current) {
          onMessagesAdded(nextMessages);
          markChatSeen(chatRef, userUID).then;
        }
      },
    });

    updateReceiverNameToMyContactName(chatRef, contact.userUID);

    return () => {
      unsubChat?.();
      unsubMessages?.();
    };
  }, [chatRef, userUID, setMessages]);

  useFocusEffect(
    React.useCallback(() => {
      if(!userUID) return
      markChatSeen(chatRef, userUID).then;

      const appStateRef = {current: AppState.currentState};
      const appStateSubscription = AppState.addEventListener(
        'change',
        (nextState) => {
          const wasActive = appStateRef.current === 'active';
          const isActive = nextState === 'active';
          appStateRef.current = nextState;

          if (wasActive === isActive || !userUID) {
            return;
          }
          if (isActive) {
            markChatSeen(chatRef, userUID).catch(() => null);
          }
        }
      );

      const seenTimer = setInterval(() => {
        if (appStateRef.current === 'active' && userUID) {
          markChatSeen(chatRef, userUID).then;
        }
      }, 10000);

      return () => {
        clearInterval(seenTimer);
        appStateSubscription.remove();
      };
    }, [chatRef, dispatch, userUID])
  );

  const isLastSeenEnabled = receiverChatSettings?.chat?.enableLastSeen;
  const isOnlineStatusEnabled = receiverChatSettings?.chat?.enableOnlineStatus;

  const receiverLastSeenAt = (receiverParticipant?.lastSeenAt as FirebaseFirestoreTypes.Timestamp)?.toDate() || 0;

  const isContactOnline =
    isOnlineStatusEnabled &&
    Math.abs(moment().diff(receiverLastSeenAt, 'seconds')) < 10;

  const onlineText = isContactOnline
    ? i18n.t('chatV2.status.online', {defaultValue: 'Online'})
    : receiverLastSeenAt && isLastSeenEnabled
      ? i18n.t('chatV2.status.lastSeen', {
          defaultValue: 'Last seen {{time}}',
          time: moment(receiverLastSeenAt).fromNow(),
        })
      : i18n.t('chatV2.status.offline', {defaultValue: 'Offline'});

  const sendMessage = (conversation: IConversation) => {
    const text =
      (conversation && i18n.t(conversation?.phraseKey)) ||
      String(inputText || '').trim();
    if (!text) {
      return;
    }

    try {
      setInputText('');
      sendTextMessage({
        chatRef,
        text,
        receiverChatUser: !receiverChatSettings?.chat?.enablePushNotification
          ? null
          : receiverChatSettings,
        senderChatUser: !receiverChatSettings?.chat?.enablePushNotification
          ? null
          : senderChatSettings,
        conversation,
        name: senderName,
        mobile: userMobile,
      });
      // markChatSeen(chatRef, userUID).then();
    } catch {
      dispatch(
        SetToast(
          i18n.t('chatV2.errors.sendFailed', {
            defaultValue: 'Unable to send message',
          }),
          'danger'
        )
      );
    } finally {
    }
  };

  return {
    chatId,
    chat,
    receiverParticipant,
    contact,
    userUID,
    onlineText,
    isChatEnabled:
      senderChatSettings?.chat?.enable && receiverChatSettings?.chat?.enable,
    isDisplayNameEnabled: true,
    receiverChatSettings,
    messages: messages || [],
    inputText,
    setInputText,
    sendMessage,
    goBack: () => navigation.goBack(),
  };
};
