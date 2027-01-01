import moment from 'moment';
import i18n from 'src/i18next/i18n';
import Contacts, {Contact} from 'react-native-contacts';
import { FirestoreDate } from '../types';

export const normalizeChatUserId = (value?: string): string => {
  const raw = String(value || '').trim();
  if (!raw) {
    return '';
  }

  const keepsPlus = raw.startsWith('+');
  const digitsOnly = raw.replace(/\D/g, '');

  if (!digitsOnly) {
    return '';
  }

  let normalizedDigits = digitsOnly;

  if (normalizedDigits.startsWith('00966')) {
    normalizedDigits = `966${normalizedDigits.slice(5)}`;
  }

  if (normalizedDigits.startsWith('05') && normalizedDigits.length === 10) {
    normalizedDigits = `966${normalizedDigits.slice(1)}`;
  }

  if (normalizedDigits.startsWith('5') && normalizedDigits.length === 9) {
    normalizedDigits = `966${normalizedDigits}`;
  }

  if (normalizedDigits.startsWith('966')) {
    return `+${normalizedDigits}`;
  }

  if (keepsPlus) {
    return `+${normalizedDigits}`;
  }

  return `+${normalizedDigits}`;
};

// Masks the first name to its first letter + 5 asterisks (e.g. "John Smith"
// -> "J***** Smith"), used when a contact has enableDisplayName off.
export const maskDisplayName = (fullName?: string): string => {
  const trimmed = String(fullName || '').trim();
  if (!trimmed) {
    return trimmed;
  }

  const [first, ...rest] = trimmed.split(/\s+/);
  const masked = `${first[0]}*****`;

  return [masked, ...rest].join(' ');
};

export const getOtherUserId = (
  participantIds: string[] = [],
  userId: string
): string => {
  return participantIds.find((person) => person !== userId) || '';
};


export const formatChatTime = (date?: FirestoreDate): string => {
  if (!date) return '';

  try {
    // Normalize to JS Date
    const rawDate: Date =
      (date as any)?.toDate?.() ??
      (typeof date === 'number' ? new Date(date) : new Date(date as any));

    if (!rawDate || isNaN(rawDate.getTime())) return '';

    // Use i18n locale (fallback to 'en') so Moment formats/localizes correctly
    const locale =  'en';
    moment.locale(locale);

    const value = moment(rawDate);
    if (!value.isValid()) return '';

    const minutesDiff = Math.abs(moment().diff(value, 'minutes'));

    if (minutesDiff < 1) {
      return i18n.t('chatV2.list.now', { defaultValue: 'now' });
    }

    if (minutesDiff < 60) {
      return value.fromNow(true); // "5 minutes" (no suffix)
    }

    if (value.isSame(moment(), 'day')) {
      return value.format('HH:mm a');
    }

    if (value.isSame(moment(), 'year')) {
      return value.format('D MMM');
    }

    return value.format('D MMM YYYY');
  } catch (err) {
    console.error('formatChatTime error:', err);
    return '';
  }
};

const CHAT_PERMISSION_ERROR_MARKERS = [
  'permission-denied',
  'failed-precondition',
  'admin_only_operation',
  'auth/unknown',
  'unauthenticated',
  'operation-not-allowed',
  'sign-in-anonymously',
];

const CHAT_INVALID_CONTACT_ERROR_MARKERS = [
  'party id',
  'profile',
  'not available',
  'mobile is not valid',
  'user id is invalid',
];

export const classifyChatOpenError = (errorText: string) => {
  const normalized = String(errorText || '').toLowerCase();

  return {
    permissionError: CHAT_PERMISSION_ERROR_MARKERS.some((marker) =>
      normalized.includes(marker)
    ),
    invalidContactError: CHAT_INVALID_CONTACT_ERROR_MARKERS.some((marker) =>
      normalized.includes(marker)
    ),
  };
};

const normalizeSaudiNumber = (phone: string) => {
  let number = phone.replace(/\D/g, '');

  // 0501234567 -> 966501234567
  if (number.startsWith('05')) {
    number = `966${number.substring(1)}`;
  }

  // +966501234567 -> 966501234567
  if (number.startsWith('966')) {
    return number;
  }

  return number;
};

export const findContactByPhoneNumber = async (phoneNumber: string) => {
  const contacts = await Contacts.getAll();

  const targetNumber = normalizeSaudiNumber(phoneNumber);

  return contacts.find((contact) =>
    contact.phoneNumbers?.some((phone) => {
      const contactNumber = normalizeSaudiNumber(phone.number);

      return contactNumber === targetNumber;
    })
  );
};

export const getContactDisplayName = (contact: Contact) => {
  return (
    contact.displayName ||
    [contact.givenName, contact.middleName, contact.familyName]
      .filter(Boolean)
      .join(' ')
  );
};
