/**
 * Firestore Layer - Beneficiary Required Fields
 *
 * Simple data access layer for Firestore.
 * Handles document fetching and field extraction.
 *
 * Collection: beneficiaries_required_fields
 * Documents use hierarchy: common → delivery → mto → country → currency
 */

import {getDocumentData} from 'src/database/firestore/util';
import {parseFields, extractDocData, mergeFieldsBySpecificity} from '../../utils/fieldUtils';

const COLLECTION = 'beneficiaries_required_fields';

/**
 * Fetch beneficiary fields from Firestore
 * 
 * Builds list of document IDs (from generic to specific),
 * fetches all in parallel, and returns organized fields.
 */
export const getBeneficiaryFieldsFromFirestore = async (params: {
  deliveryOption: string;
  country: string;
  currency: string;
  mto: string;
}): Promise<{
  commonFields: any[];
  mtoFields: Record<string, any[]>;
}> => {
  
  const deliveryOption = params.deliveryOption.toLowerCase();
  const country = params.country.toLowerCase();
  const mto = params.mto.toLowerCase();
  const currency = params.currency.toLowerCase();

  // Build document IDs (ordered by specificity - less specific first)
  const commonDocIds = [
    'common',
    `common-${deliveryOption}`,
    `common-${mto}`,
    `common-${country}`,
    `common-${deliveryOption}-${country}`,
    `common-${deliveryOption}-${country}-${mto}`,
    `common-${deliveryOption}-${country}-${mto}-${currency}`
  ];
  console.log("🚀 ~ getBeneficiaryFieldsFromFirestore ~ commonDocIds:", commonDocIds)

  const mtoDocIds = [   
    `mto-${deliveryOption}-${mto}`,
    `mto-${deliveryOption}-${country}`,
    `mto-${deliveryOption}-${country}-${mto}`,
    `mto-${deliveryOption}-${country}-${mto}-${currency}`,
  ];
    console.log("🚀 ~ getBeneficiaryFieldsFromFirestore ~ mtoDocIds:", mtoDocIds)

  const docIds = [...commonDocIds, ...mtoDocIds];

  // Fetch all documents in parallel
  const snapshots = await Promise.all(
    docIds.map(id => getDocumentData(COLLECTION, id).catch(() => null))
  );

  // Build map for quick access
  const docs = new Map<string, any>();
  docIds.forEach((id, idx) => {
    docs.set(id, extractDocData(snapshots[idx]));
  });

    console.log("🚀 ~ getBeneficiaryFieldsFromFirestore ~ docs:", docs)

  // Extract common fields (3-level hierarchy)
  const commonFields = mergeFieldsBySpecificity(commonDocIds.map(id => parseFields(docs.get(id))));
  console.log("🚀 ~ getBeneficiaryFieldsFromFirestore ~ commonFields:", commonFields)

  const mtoFieldsRaw = mergeFieldsBySpecificity(mtoDocIds.map(id => parseFields(docs.get(id))), true);
  console.log("🚀 ~ getBeneficiaryFieldsFromFirestore ~ mtoFieldsRaw:", mtoFieldsRaw)


  const mtoFields: Record<string, any[]> = {[mto]: mtoFieldsRaw};

  return {commonFields, mtoFields};
};
