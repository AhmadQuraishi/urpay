/**
 * BeneficiaryFormFields utils - self-contained
 */

export {
  getValueFromSelected,
  getFieldLabel,
  getFieldPlaceholder,
  getTranslationField,
  getActiveDependentFieldNames,
  getInputHintKey,
  isBankField,
  areAllBankFieldsFilled,
  getKeyboardType,
  isDateField,
  getDateFormatFromField,
  parseMaxDate,
} from './fieldUtils';
export type {FieldTranslations} from './fieldUtils';
export {getEnumeratedOptions} from './getEnumeratedOptions';
export {resolveUrlPlaceholders, parseParameters} from './requestUrlResolver';
export {
  extractDependenciesFromUrl,
  extractDependenciesFromParameters,
  checkFieldDependencies,
  buildBankCascadeParams,
} from './checkFieldDependencies';
export {getDialCodeFromISO3} from './getDialCodeFromISO3';
