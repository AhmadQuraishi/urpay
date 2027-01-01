/**
 * Field Utilities
 *
 * Helper functions for parsing and extracting Firestore field data
 */

/**
 * Safely parse JSON fields from a document
 * Handles both string-encoded JSON and native objects/arrays
 */
export const parseFields = (doc: any): any[] => {
  if (!doc) return [];
  try {
    const fields = doc.fields || doc;
    return typeof fields === 'string' ? JSON.parse(fields) : Array.isArray(fields) ? fields : [];
  } catch (e) {
    console.error('[parseFields] Error parsing fields:', e);
    return [];
  }
};

/**
 * Safely extract data from Firestore snapshot or plain object
 * Handles both Firestore DocumentSnapshot and plain data objects
 */
export const extractDocData = (snapshot: any): any => {
  if (!snapshot) return null;
  if (typeof snapshot.data === 'function') return snapshot.data();
  return snapshot;
};

/**
 * Merge fields by specificity and filter by visibility
 * Fields are merged in order (least to most specific)
 * More specific fields override less specific ones
 * Removes fields with empty visibility
 */
/**
 * Mark fields as hidden (visibility: 'HD') based on fieldDefaults names.
 * Used to hide pre-filled fields from rendering while keeping them in the form data.
 */
export const markFieldsAsHidden = (
  groupedFields: Record<string, any[]>,
  fieldDefaults: Array<{fieldName: string; value: any}>,
): Record<string, any[]> => {
  const hiddenNames = new Set(fieldDefaults.map(def => def.fieldName));
  const markHidden = (fields: any[]) =>
    fields.map(f => hiddenNames.has(f.fieldName) ? { ...f, visibility: 'HD' } : f);
  const result: Record<string, any[]> = {};
  for (const [key, fields] of Object.entries(groupedFields)) {
    result[key] = markHidden(fields);
  }
  return result;
};

export const mergeFieldsBySpecificity = (fieldGroups: any[][], skipEmptyVisibility = false): any[] => {
  console.log("🚀 ~ mergeFieldsBySpecificity ~ fieldGroups:", fieldGroups)
  const fieldMap = new Map<string, any>();

  // Process field groups in order - later (more specific) groups override earlier ones
  fieldGroups.forEach(fields => {
    if (!Array.isArray(fields)) return;

    fields.forEach(field => {
      if (!field?.fieldName) return;
      // More specific field overrides less specific one
      fieldMap.set(field.fieldName, field);
    });
  });

  console.log("🚀 ~ mergeFieldsBySpecificity ~ fieldMap:", fieldMap)

  if (skipEmptyVisibility) return Array.from(fieldMap.values());
  // Filter out fields with empty visibility and convert to array
  return Array.from(fieldMap.values()).filter(
    field => field.visibility !== '' && field.visibility !== null && field.visibility !== undefined
  );
};
