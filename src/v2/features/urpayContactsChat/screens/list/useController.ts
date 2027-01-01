import React, { useCallback, useEffect, useMemo } from 'react';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { useDispatch } from 'react-redux';
import { SetToast } from 'urpay/redux/redux.actions';
import {
  URPAY_CONTACTS_CHAT_CONTACTS_ROUTE,
  URPAY_CONTACTS_CHAT_CONVERSATION_ROUTE,
} from '../../constants';
import { subscribeMyChats, getChatUserByUserUID } from '../../services';
import {
  getChatUsersDocRef,
  getCurrentChatAuthUid,
} from '../../services/firestoreChatCore';
import { ChatDocumentReference, ChatParticipant, ChatSettings, ChatUser } from '../../types';
import { SwitchOption } from 'src/v2/components/molecules/switchGroup';
import { serverTimestamp } from '@react-native-firebase/firestore';
import i18n from 'src/i18next/i18n';

export const useController = () => {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const userUID = getCurrentChatAuthUid();
  const [loading, setLoading] = React.useState(true);
  const [chats, setChats] = React.useState<any[]>([]);
  const [chatUser, setChatUser] = React.useState<ChatUser | null>(null);
  const settingsModalRef = React.useRef<any>(null);
  const chatSettings:Record<string,boolean> | undefined = {... chatUser?.chat}

  const settingsOptions = useMemo<SwitchOption[]>(() => {
    return Object.keys(chatUser?.chat || {}).map((key) => {
      return {
      label: { key: `Chat.Settings.${key}` },
      value: key
    };
    });
  }, [chatUser]);

  useEffect(() => {
    if (!userUID) {
      return;
    }

    getChatUserByUserUID(userUID).then((user) => {
      if (user) {
        setChatUser(user);
      }
    });
  }, [userUID]);



  useFocusEffect(
    React.useCallback(() => {
      if (!userUID) {
        setLoading(false);
        return;
      }

      let unsubscribe: undefined | (() => void);
      let active = true;

      const run = async () => {
        try {
          unsubscribe = subscribeMyChats(userUID, (list) => {
            if (active) {
              setChats(list);
              setLoading(false);
            }
          });
        } catch {
          if (active) {
            setLoading(false);
          }
        }
      };

      run();

      return () => {
        active = false;
        unsubscribe?.();
      };
    }, [userUID])
  );

  const onOpenContacts = () => {
    navigation.navigate(URPAY_CONTACTS_CHAT_CONTACTS_ROUTE);
  };

  const onOpenConversation = (params: {
    chatId: string;
    chatRef: ChatDocumentReference;
    contact: ChatParticipant;
  }) => {
    navigation.navigate(URPAY_CONTACTS_CHAT_CONVERSATION_ROUTE, params);
  };

  const showSettingsModal = useCallback(() => {
    if (settingsModalRef.current) {
      settingsModalRef.current.open();
    }
  }, [settingsModalRef]);

  const updateChatSettings = useCallback(
    (values:Record<string,boolean> ) => {
      if (!chatUser) {
        return;
      }

      setChatUser({ ...chatUser, chat: values as unknown as ChatSettings});

      getChatUsersDocRef()
        .doc(userUID)
        .update({
          chat: values,
          updatedAt: serverTimestamp(),
        })
        .then(() => {
          dispatch(SetToast(i18n.t('Chat.Settings.Msg.Success'), 'success'));
        })
        .catch((error) => {
          dispatch(SetToast(i18n.t('Chat.Settings.Msg.Failure'), 'danger'));
        });
    },
    [userUID, chatUser]
  );

  return {
    loading,
    chats,
    onOpenContacts,
    onOpenConversation,
    settingsModalRef,
    showSettingsModal,
    updateChatSettings,
    settingsOptions,
    chatSettings,
  };
};
