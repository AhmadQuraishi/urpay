import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import _ from 'lodash';
import i18n from 'src/i18next/i18n';
import {
  getUserMobile,
  getUserConsumerName,
} from 'urpay/redux/redux.selectors';
import { SetToast } from 'urpay/redux/redux.actions';
import {
  URPAY_CONTACTS_CHAT_CONVERSATION_ROUTE,
} from '../../constants';
import {
  getOrCreateChat,
} from '../../services';
import {
  classifyChatOpenError,
  normalizeChatUserId,
} from '../../utils/chat';
import { ChatContact } from '../../types';
import { getCurrentChatAuthUid } from '../../services/firestoreChatCore';

export const useController = () => {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const userMobile = useSelector(getUserMobile);
  const userId = normalizeChatUserId(userMobile);
  const userName = useSelector(getUserConsumerName);



  const openConversation = async (item: any) => {
    try {
      if (!userId) {
        throw new Error('Current user mobile is not available');
      }

      const otherMobile = normalizeChatUserId(item.mobile);
      if (!otherMobile) {
        throw new Error('Selected contact mobile is not valid');
      }

      if (otherMobile === userId) {
        dispatch(
          SetToast(
            i18n.t('chatV2.errors.cannotChatWithSelf', {
              defaultValue: 'You cannot start a chat with yourself',
            }),
            'danger'
          )
        );
        return;
      }
      const userUID = getCurrentChatAuthUid()
      const sender: ChatContact = {
        userUID,
        name: userName?.en || userName?.ar,
        avater: '',
        mobile: userMobile
      };

      const receiver: ChatContact = {
        name: item.fullName,
        avater: '',
        mobile: otherMobile
      };

      const { chatRef, receiverUID } = await getOrCreateChat(sender, receiver);
      receiver.userUID = receiverUID
      navigation.replace(URPAY_CONTACTS_CHAT_CONVERSATION_ROUTE, {
        chatId: chatRef.id,
        chatRef: chatRef,
        contact: receiver,
      });
    } catch (error: any) {
      const errorCode = String(error?.errorCode || error?.code || '');
      const errorDescription = String(
        error?.description || error?.message || ''
      );
      const errorMessage = String(error?.message || '');
      const fullErrorText = `${errorCode} ${errorDescription} ${errorMessage}`;

      console.log('UrpayContactsChat openConversation failed', {
        stage: 'contact_open',
        errorCode: errorCode || 'UNKNOWN',
        description: errorDescription || 'Unknown',
        message: errorMessage || 'Unknown',
      });

      const { permissionError, invalidContactError } = classifyChatOpenError(
        fullErrorText
      );

      const toastMessage = permissionError
        ? i18n.t('chatV2.errors.unavailableEnvironment', {
          defaultValue: 'Chat is temporarily unavailable in this environment',
        })
        : invalidContactError
          ? i18n.t('chatV2.errors.contactUnavailable', {
            defaultValue: 'Selected contact is not available on urpay chat',
          })
          : i18n.t('chatV2.errors.openContactFailed', {
            defaultValue: 'Unable to open chat contact now',
          });

      dispatch(SetToast(toastMessage, 'danger'));
    } 
  };

  return {
    openConversation,
  };
};
