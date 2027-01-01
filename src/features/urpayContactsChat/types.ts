import type {FirebaseFirestoreTypes} from '@react-native-firebase/firestore';

export type ChatDocumentReference =
  FirebaseFirestoreTypes.DocumentReference<FirebaseFirestoreTypes.DocumentData>;

export type ChatMemberState = {
  userId: string;
  userName: string;
  userIcon?: string;
  authUid?: string;
  lastSeenAt?: Date | null;
  updatedAt?: Date | null;
  lastSeenCount: number;
  lastPushSentAt?: Date | null;
  // Set per participant, so each side mutes the conversation independently.
  // A date in the future suppresses push, in-app banner and badge for this user.
  mutedUntil?: Date | null;
  online: boolean;
};

type ChatStatus = 'Open' | 'Rejected' | 'Cancelled' | 'Closed' | 'Resolved';

export type ChatMessageDoc = {
  id: string;
  userUID: string;
  text: string;
  type: 'text';
  createdAt: FirebaseFirestoreTypes.Timestamp;
  sending?: boolean;
  conversation: IConversation;
  participantIds: string[];
};

export enum ChatMessageStatus {
  SENDING,
  RECEIVED,
  SEEN,
}

export interface ChatContact {
  userUID?: string;
  mobile: string;
  name: string;
  avater?: string;
}

export interface ChatSettings {
  enable: boolean;
  enableDisplayName: boolean;
  enableLastSeen: boolean;
  enableMessageDeliveryStatus: boolean;
  enableMessageReadStatus: boolean;
  enableOnlineStatus: boolean;
  enablePushNotification: boolean;
  online: boolean;
}

export interface ChatUser {
  avatar: string | null;
  chat: ChatSettings;
  createdAt: FirebaseFirestoreTypes.Timestamp;
  deleted: boolean;
  deletedAt: FirebaseFirestoreTypes.Timestamp | null;
  mobile: string;
  pushNotificationToken: string;
  updatedAt: FirebaseFirestoreTypes.Timestamp;
  userUID: string;
}

export interface ChatParticipant {
  userUID: string;
  name: string;
  avater?: string;
  mobile: string;
  lastSeenAt: FirebaseFirestoreTypes.Timestamp;
  lastSeenCount: number;
  participantIds: string[];
}

interface ChatParticipants {
  sender: ChatParticipant;
  receiver: ChatParticipant;
}

export interface IChat {
  id: string;
  participantIds: string[];
  status: ChatStatus;
  createdAt: FirebaseFirestoreTypes.Timestamp; // ISO date string
  updatedAt: FirebaseFirestoreTypes.Timestamp; // ISO date string
  totalMessagesCount: number;
  lastMessage: ChatMessageDoc;
  lastMessageSenderId: string;
  unreadCounts: Record<string, number>; // e.g. { [userUID]: number }
  participants: ChatParticipants;
  chatRef: ChatDocumentReference;
}

export enum EConversationRole {
  CATEGORY = 'CATEGORY',
  PROMPT = 'PROMPT',
  ANSWER = 'ANSWER',
  STANDALONE = 'STANDALONE',
}

export enum EConversationStatus {
  YES = 'Yes',
  NO = 'No',
}
export interface IConversation {
  id: string;
  parentId: string;
  resolvedIds: string[];
  phraseKey: string;
  role: EConversationRole;
  sortOrder: number;
  status: EConversationStatus;
  optionsCount: number;
  topic: string;
  isActive: boolean;
}
