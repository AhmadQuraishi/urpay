export const URPAY_CONTACTS_CHAT_ROUTE = 'UrpayContactsChat';
export const URPAY_CONTACTS_CHAT_CONTACTS_ROUTE = 'UrpayContactsChatContacts';
export const URPAY_CONTACTS_CHAT_CONVERSATION_ROUTE =
  'UrpayContactsChatConversation';

export const URPAY_CONTACTS_CHAT_STATUS = {
  OPEN: 'Open',
  REJECTED: 'Rejected',
  CANCELLED: 'Cancelled',
  CLOSED: 'Closed',
  RESOLVED: 'Resolved',
} as const;

export const URPAY_CONTACTS_CHAT_BLOCKED_STATUSES = new Set([
  URPAY_CONTACTS_CHAT_STATUS.REJECTED,
  URPAY_CONTACTS_CHAT_STATUS.CANCELLED,
  URPAY_CONTACTS_CHAT_STATUS.CLOSED,
  URPAY_CONTACTS_CHAT_STATUS.RESOLVED,
]);

export const URPAY_CONTACTS_CHAT_USERS_COLLECTION = 'chat_users';
export const URPAY_CONTACTS_CHAT_COLLECTION = 'chat';
export const URPAY_CONTACTS_CHAT_PARTICIPANTS_COLLECTION = 'participants';

// `Action` value the notification backend sends for a new chat message. The
// push pipeline switches on it in Util.Functions.PushNotificationNavigation.
export const URPAY_CHAT_PUSH_ACTION = 'CHAT_MESSAGE';

// Chat gets its own Android channel so the OS-level toggle is independent of
// the app-wide `default` channel used by every other notification.
export const URPAY_CHAT_ANDROID_CHANNEL_ID = 'chat';

// Emitted with the raw push data payload when a chat push lands while the app
// is in the foreground; the in-app banner listens for it instead of letting the
// OS raise a notification over the app.
export const CHAT_IN_APP_MESSAGE_EVENT = 'CHAT_IN_APP_MESSAGE';

export const  URPAY_CONTACTS_CHAT_MESSAGES_COLLECTION='messages'

export const URPAY_CONTACTS_CHAT_CONVERSATION_COLLECTION = "chat_conversation"
 
export const URPAY_CONTACTS_CHAT_CONVERSATION_MESSAGES_COLLECTION ='chatMessages'