export const FIELD_TYPES = {
  TEXT: 'text',
  NUMBER: 'number',
  EMAIL: 'email',
  PHONE: 'phone',
  CREDIT_CARD: 'credit_card',
  PASSWORD: 'password',
  TEXTAREA: 'textarea',
  SELECT: 'select',
  MULTI_SELECT: 'multi_select',
  CHECKBOX: 'checkbox',
  RADIO: 'radio',
  SWITCH:'switch',
  DATE: 'date',
  DATETIME: 'datetime',
  TIME: 'time',
  DATE_RANGE: 'date_range',
  CHIPS:'chips',
  FILE: 'file',
  HIDDEN: 'hidden',
  BANK: 'bank',
} as const;

export const VALIDATION_TYPES = {
  REQUIRED: 'required',
  MIN_LENGTH: 'minLength',
  MAX_LENGTH: 'maxLength',
  MIN: 'min',
  MAX: 'max',
  PATTERN: 'pattern',
  EMAIL: 'email',
  PHONE: 'phone',
  MIN_DATE: 'minDate',      
  MAX_DATE: 'maxDate',     
  CUSTOM: 'custom',
} as const;

export const DEPENDENCY_TYPES = {
  REQUIRED: 'required',
  OPTIONAL: 'optional',
} as const;

export const OPERATORS = {
  EQUALS: 'equals',
  NOT_EQUALS: 'not_equals',
  CONTAINS: 'contains',
  NOT_CONTAINS: 'not_contains',
  GREATER_THAN: 'greater_than',
  LESS_THAN: 'less_than',
  GREATER_THAN_EQUAL: 'greater_than_equal',
  LESS_THAN_EQUAL: 'less_than_equal',
  IN: 'in',
  NOT_IN: 'not_in',
  HAS_VALUE: 'has_value',
  IS_EMPTY: 'is_empty',
  MEETS_MIN_LENGTH: 'meets_min_length',
  MEETS_MAX_LENGTH: 'meets_max_length',
  IS_VALID: 'is_valid',
} as const;
