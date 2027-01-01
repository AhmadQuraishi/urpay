import {DynamicFieldType} from './types';

export const FALLBACK_FIELD: DynamicFieldType = {
  key: 'accountNumber',
  label: 'Account Number',
  placeholder: 'Enter account number',
  required: true,
  keyboardType: 'default',
};

export const parseJSON = (value?: string | null): any => {
  if (!value || typeof value !== 'string') {
    return null;
  }

  try {
    return JSON.parse(value);
  } catch (_) {
    return null;
  }
};

export const normalizeField = (
  field: any,
  keyHint: string = ''
): DynamicFieldType | null => {
  if (typeof field === 'string') {

    return {
      key: field,
      label: field,
      placeholder: `${field}`,
      required: true,
    };
  }

  if (!field || typeof field !== 'object') {
    return null;
  }

  const key = String(
    field.key ||
      field.name ||
      field.fieldName ||
      field.id ||
      field.code ||
      keyHint
  ).trim();

  if (!key) {
    return null;
  }

  const label = String(
    field.label || field.title || field.displayName || key
  );
  const type = String(field.type || field.inputType || '').toLowerCase();
  const keyboardType =
    type.includes('number') || type.includes('numeric')
      ? 'number-pad'
      : 'default';

  return {
    key,
    label,
    placeholder: String(field.placeholder || label),
    required: field.required !== false,
    keyboardType,
  };
};

export const getDynamicFields = (
  transactionRequiredFieldsJson?: string
): DynamicFieldType[] => {
  const parsed = parseJSON(transactionRequiredFieldsJson);

  if (Array.isArray(parsed)) {
    const fields = parsed
      .map((field) => normalizeField(field))
      .filter(Boolean) as DynamicFieldType[];

    return fields.length ? fields : [FALLBACK_FIELD];
  }

  if (parsed && typeof parsed === 'object') {
    if (Array.isArray(parsed.fields)) {
      const fields = parsed.fields
        .map((field: any) => normalizeField(field))
        .filter(Boolean) as DynamicFieldType[];

      return fields.length ? fields : [FALLBACK_FIELD];
    }

    const keys = Object.keys(parsed);
    if (!keys.length) {
      return [FALLBACK_FIELD];
    }

    const fields = keys
      .map((key) => normalizeField(parsed[key], key))
      .filter(Boolean) as DynamicFieldType[];

    return fields.length ? fields : [FALLBACK_FIELD];
  }

  return [FALLBACK_FIELD];
};

export const getReceiverFields = (
  receiverRequiredFieldsJson?: string
): DynamicFieldType[] => {
  const parsed = parseJSON(receiverRequiredFieldsJson);

  if (!parsed) {
    return [];
  }

  const list = Array.isArray(parsed)
    ? parsed.map((field) => normalizeField(field))
    : Array.isArray(parsed.fields)
      ? parsed.fields.map((field: any) => normalizeField(field))
      : typeof parsed === 'object'
        ? Object.keys(parsed).map((key) => normalizeField(parsed[key], key))
        : [];

  return list.filter(Boolean) as DynamicFieldType[];
};

export const parseReceiverFields = (
  receiverRequiredFieldsJson?: string
): Record<string, string> => {
  const parsed = parseJSON(receiverRequiredFieldsJson);

  if (!parsed) {
    return {};
  }

  if (Array.isArray(parsed)) {
    return parsed.reduce(
      (acc, item) => {
        const key = normalizeField(item)?.key;

        if (key) {
          acc[key] = '';
        }

        return acc;
      },
      {} as Record<string, string>
    );
  }

  if (typeof parsed === 'object') {
    return Object.keys(parsed).reduce(
      (acc, key) => {
        acc[key] = '';
        return acc;
      },
      {} as Record<string, string>
    );
  }

  return {};
};
