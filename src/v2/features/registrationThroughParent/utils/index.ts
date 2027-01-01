// Utility functions for the registrationThroughParent feature.
// Migrated (scaffold) from legacy:
//   functions/verifyParentNumber.js, functions/checkARBCustomer.js

import { consumerContactsFilter, getARBCustomer } from '../api';
import { GetARBCustomerRes, ParentLookupResult } from '../api/types';

/** Accepts +9665XXXXXXXX | 9665XXXXXXXX | 009665XXXXXXXX | 05XXXXXXXX */
const ALLOWED_MOBILE_REGEX =
  /^\+9665[0-9]{8}$|^9665[0-9]{8}$|^009665[0-9]{8}$|^05[0-9]{8}$/;

/** First-name validation: latin or arabic letters only (single word). */
const NAME_REGEX = /^[a-zA-Z\u0621-\u064A]+$/;

/**
 * Normalizes any supported Saudi mobile format to the canonical +9665XXXXXXXX form.
 * Returns null when the input does not match an allowed format.
 */
export const normalizeParentMobile = (raw: string): string | null => {
  const phone = raw.replace(/\s/g, '');

  if (!ALLOWED_MOBILE_REGEX.test(phone)) {
    return null;
  }

  if (/^9665[0-9]*/.test(phone)) {
    return `+${phone}`;
  }
  if (/^009665[0-9]*/.test(phone)) {
    return `+${phone.substring(2)}`;
  }
  if (/^05[0-9]*/.test(phone)) {
    return `+966${phone.substring(1)}`;
  }
  return phone;
};

/** Validates a kid first name (takes the first whitespace-delimited token). */
export const isValidKidName = (name: string): boolean => {
  const first = name?.trim()?.split(' ')?.[0] ?? '';
  return first.length > 0 && NAME_REGEX.test(first);
};

/** Extracts the first token used as the family member first name. */
export const extractFirstName = (name: string): string =>
  name.split(' ')[0];

/**
 * Looks up a parent mobile number to decide the flow path.
 * 1. consumerContactsFilter -> is the parent already an UrPay consumer?
 * 2. If not, getARBCustomer -> is the parent an ARB (external family) customer?
 *
 * Throws on a genuine lookup failure (contacts filter withError, or a rejected
 * arb-customer call) so the caller can show a toast.
 */
export const lookupParent = async (
  canonicalPhone: string,
): Promise<ParentLookupResult> => {
  const contactsRes = await consumerContactsFilter([canonicalPhone]);

  if (contactsRes.withError) {
    const error: any = new Error(contactsRes.errorCode ?? 'CONTACTS_FILTER_ERROR');
    error.errorCode = contactsRes.errorCode;
    throw error;
  }

  const urPayFound = contactsRes.body.activeMobileContacts?.some(
    (contact) => contact.mobileNumber === canonicalPhone,
  );

  if (urPayFound) {
    return {
      isUrPayParent: true,
      isARB: false,
      parentNationalID: '',
      parentPoiType: '',
    };
  }

  // A rejected getARBCustomer call (network / server failure) propagates to the
  // caller so it can surface a toast. A resolved `withError` response just means
  // "not an ARB customer" -> fall through to the national-ID step (no toast).
  let isARB = false;
  let arbRes;
  try { 
    arbRes = await getARBCustomer(canonicalPhone);
    isARB = !arbRes.withError;
  } catch (err) {
    isARB = false;
  }

  return {
    isUrPayParent: false,
    isARB,
    parentNationalID: isARB ? arbRes.body.IDNumber : '',
    parentPoiType: isARB ? arbRes.body.IDType : '',
  };
};
