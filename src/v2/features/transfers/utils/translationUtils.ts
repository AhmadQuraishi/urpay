/**
 * Translation utilities for beneficiary creation flow.
 * Shared by confirmation, creation, and missing beneficiary screens.
 */

type TranslateFn = (key: string, options?: {defaultValue?: string}) => string;

/**
 * Returns translated label for card/section header (commonFields, requiredFields, MTO keys).
 */
export const getTranslationCard = (
  groupKey: string | undefined | null,
  t: TranslateFn
): string => {
  const safeKey = groupKey ?? '';
  return t(`beneficiaries.creation.${safeKey}`);
};
