import { RootReducer } from '../../../../../App';
import { getChatAuth, getCurrentChatAuthUid } from './firestoreChatCore';
import { addChatUser } from './firestoreChatMutations';
import AppContext from 'urpay/utils/AppContext';
import { Util } from 'urpay/utils';

// 1. Import the modular functions for Auth and Messaging
import { signInAnonymously, signOut } from '@react-native-firebase/auth';
import { getMessaging, getToken } from '@react-native-firebase/messaging';

export const authChat = async (): Promise<string> => {
  if (
    !Util.Functions.IsItemEntitled(Util.Constants.ITEM_ENTITLEMENTS.CHAT)
      .entitled
  ) {
    return Promise.reject(new Error('Chat not entitled'));
  }

  const chatAuth = getChatAuth();

  try {
    let userUID = getCurrentChatAuthUid();
    
    if (!userUID) {
      // 2. Modular approach for anonymous authentication passing your custom chatAuth instance
      const credential = await signInAnonymously(chatAuth);
      userUID = credential.user.uid;
      AppContext.put('chat.userUID', userUID, true, false);
    }

    let pushToken: string | null = null;
    try {
      // 3. Modular approach for getting the cloud messaging token
      const messagingInstance = getMessaging();
      pushToken = await getToken(messagingInstance);
    } catch (e) {
      pushToken = null;
    }

    const state = RootReducer.getState();
    const userDetails = state.UserDetails;
    if (!userDetails?.mobile) {
      return Promise.reject(userUID);
    }
    
    const { mobile } = userDetails;
    await addChatUser({
      mobile: mobile || '',
      pushToken: pushToken || null,
      userUID: userUID || '',
    });
    
    return Promise.resolve(userUID);
  } catch (error: any) {
    return Promise.reject(error);
  }
};

export const logoutChat = async (): Promise<void> => {
  const chatAuth = getChatAuth();
  // 4. Modular approach for handling user logouts safely
  return signOut(chatAuth);
};
