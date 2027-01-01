/**
 * Firestore Layer - Purpose of Transfer Options
 *
 * Fetches purpose-of-transfer options from the
 * `internationl_transfer_purposes` Firestore collection.
 */

import {getDocumentData} from 'src/database/firestore/util';

const COLLECTION = 'internationl_transfer_purposes';

export interface PurposeOfTransferOption {
  value: string;
  labelKey: string;
}

/**
 * Fetch purpose-of-transfer options from Firestore.
 * Uses `{mto}` as the base document. If `{mto}_{country}` exists,
 * it provides more specific options that override the base.
 */
export const getPurposeOfTransferFromFirestore = async (
  mto: string,
  country: string
): Promise<PurposeOfTransferOption[]> => {
  const mtoLower = mto.toLowerCase();
  const countryLower = country.toLowerCase();

  // Try country-specific document first; if it exists, use it and skip MTO-level
  if (countryLower) {
    const countryDocId = `${mtoLower}_${countryLower}`;
    const countrySnapshot = await getDocumentData(COLLECTION, countryDocId) as any;
    if (countrySnapshot && countrySnapshot.exists()) {
      return parseOptions(countrySnapshot.data());
    }
  }

  // Fall back to MTO-level document
  const mtoSnapshot = await getDocumentData(COLLECTION, mtoLower) as any;
  if (mtoSnapshot && mtoSnapshot.exists()) {
    return parseOptions(mtoSnapshot.data());
  }

  return [];
};

function parseOptions(docData: any): PurposeOfTransferOption[] {
  // Support both: array field `options`, array field `data`, or JS-style string field `data`
  let raw: unknown[] = [];

  if (Array.isArray(docData?.options)) {
    raw = docData.options;
  } else if (typeof docData?.data === 'string') {
    try {
      // Convert JS object notation to valid JSON:
      // - Replace single quotes with double quotes
      // - Add double quotes around unquoted keys (e.g. value: -> "value":)
      const jsonString = docData.data
        .replace(/'/g, '"')
        .replace(/(\w+)\s*:/g, '"$1":');
      raw = JSON.parse(jsonString);
    } catch (e) {
      console.error('[PurposeOfTransfer] Failed to parse data string:', e);
      raw = [];
    }
  } else if (Array.isArray(docData?.data)) {
    raw = docData.data;
  }

  return raw
    .map((item: any) => ({
      value: String(item?.value ?? ''),
      labelKey: String(item?.labelKey ?? ''),
    }))
    .filter((item) => Boolean(item.value && item.labelKey));
}
