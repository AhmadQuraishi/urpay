import {LabelTranslationType} from 'src/v2/components/atoms/text';
import {
  FIELD_TYPES,
  VALIDATION_TYPES,
  DEPENDENCY_TYPES,
  OPERATORS,
} from './constants';
import { IDropDownOption } from '../form/dropDownListField';

export type FieldType = (typeof FIELD_TYPES)[keyof typeof FIELD_TYPES];
export type ValidationType =
  (typeof VALIDATION_TYPES)[keyof typeof VALIDATION_TYPES];
export type DependencyType =
  (typeof DEPENDENCY_TYPES)[keyof typeof DEPENDENCY_TYPES];
export type Operator = (typeof OPERATORS)[keyof typeof OPERATORS];

export interface ValidationRule {
  type: ValidationType;
  value?: string | number | boolean | Date | 'now';
  message?: LabelTranslationType;
  pattern?: string;
  custom?: (value: any) => boolean | string;
}

export interface FieldDependency {
  field: string;
  operator: Operator;
  value: any;
  action: DependencyType;
}

export interface FormField {
  name: string;
  label?: LabelTranslationType;
  modalTitle?: LabelTranslationType;
  modalSubtitle?: LabelTranslationType;
  labels?: LabelTranslationType[]; // this will only works for date range as it has two fields
  placeholder?: LabelTranslationType;
  type: FieldType;
  options?: Array<{label: LabelTranslationType; value: any; icon?: string; subLabel?: LabelTranslationType}>;
  defaultValue?: any;
  validation?: ValidationRule[];
  disabled?: boolean;
  multiple?: boolean; // this if we have mulitple selection in switch / checkbox select all
  required?: boolean;
  helpText?: LabelTranslationType; // this text is shown under the text field
  helpTextResolver?: (context: {
    values: Record<string, any>;
    field: FormField;
  }) => LabelTranslationType | undefined;
  isHijri?: boolean;
  order?: number;
  numberOfLines?: number; // this is for textarea
  maxLength?: number; // this is for textarea
  minHeight?: number; // this is for textarea
  layout?: 'horizontal' | 'vertical' | 'wrap'; // this for date range input and chips view
  align?: 'start' | 'end'; // this is for radio and switch
  format?: string;
  mode?: 'DAY_MONTH_YEAR' | 'MONTH_YEAR' | 'NUMBER_PICKER'; // or import from your enum
  conditional?: {
    show?: FieldDependency[];
    hide?: FieldDependency[];
    disable?: FieldDependency[];
  };
  withCountryCode? : boolean ; // this is for phone field
}

export interface FormSection {
  name: string;
  title?: LabelTranslationType;
  description?: LabelTranslationType;
  placeholder?: LabelTranslationType;
  fields: FormField[] | Field[];
  order: number;
}

export interface FormConfig {
  id: string;
  title?: LabelTranslationType;
  description?: LabelTranslationType;
  sections: FormSection[];
  onSubmit?: (values: any) => void | Promise<void>;
  initialValues?: Record<string, any>;
  className?: string;
  layout?: 'vertical' | 'horizontal' | 'grid';
}

export interface ComputedField {
  watchFields: string[]; // Fields to observe
  compute: (values: any) => any; // Return object with fields to update
}

export interface IFormBuilderProps {
  config: FormConfig;
  onSubmit?: (values: any) => void | Promise<void>;
  onValidityChange?: (isValid: boolean) => void;
  onSubmittingChange?: (isSubmitting: boolean) => void;
  initialValues?: Record<string, any>;
  className?: string;
  onFieldChange?: (fieldName: string, value: any) => void;
  onCountryFieldChange?: (fieldName: string, value: any) => void;
  computedFields?: ComputedField[];
}

export interface IFormFieldProps {
  field: FormField;
  value: any;
  onChange: (value: any) => void;
  onCountryChange: (value: IDropDownOption) => void;
  onBlur: () => void;
  error?: string;
  touched?: boolean;
  disabled?: boolean;
  className?: string;
  required: boolean;
  formValues?: Record<string, any>;
  resolvedHelpText?: LabelTranslationType;
  setFieldValue?: (fieldName: string, value: any) => void; // For custom fields that need to update multiple fields
}

export interface IFormSectionProps {
  section: FormSection;
  values: Record<string, any>;
  errors: Record<string, any>;
  touched: Record<string, any>;
  handleChange?: any; // Formik's handleChange function (optional, not used by FormSection)
  handleBlur?: any; // Formik's handleBlur function (optional, not used by FormSection)
  setFieldValue: (field: string, value: any) => void;
  setFieldTouched: (field: string, touched?: boolean) => void;
  className?: string;
  // onCountryChange?: (value: IDropDownOption) => void;
}

export interface IBaseField {
  name: string;
  label?: LabelTranslationType;
  placeholder?: string;
  type: FieldType;
  defaultValue?: any;
  validation?: ValidationRule[];
  disabled?: boolean;
  order?: number;
  conditional?: {
    show?: FieldDependency[];
    hide?: FieldDependency[];
    disable?: FieldDependency[];
  };
}

export type FieldLayout = 'horizontal' | 'vertical' | 'wrap';
export type FieldAlign = 'start' | 'end';

export interface IBaseField {
  name: string;
  label?: LabelTranslationType;
  placeholder?: string;
  type: FieldType;
  defaultValue?: any;
  validation?: ValidationRule[];
  disabled?: boolean;
  order?: number;
  conditional?: {
    show?: FieldDependency[];
    hide?: FieldDependency[];
    disable?: FieldDependency[];
  };
}

export interface ISelectableField extends IBaseField {
  options?: Array<{label: LabelTranslationType; value: any}>;
  layout?: FieldLayout; // for chips/date range
  align?: FieldAlign; // for radio/switch
  multiple?: boolean; // for multi-select
  modalTitle?: string;
  modalSubtitle?: string;
}

export interface IDateRangePickerField extends IBaseField {
  layout?: FieldLayout;
  labels?: string[]; // only works for date range as it has two fields
  isHijri?: boolean;
  format?: string;
  mode?: 'DAY_MONTH_YEAR' | 'MONTH_YEAR' | 'NUMBER_PICKER'; // or import from your enum
}

export interface ITextAreaField extends IBaseField {
  numberOfLines?: number;
  maxLength?: number;
  minHeight?: number;
}
export interface IMobileField extends IBaseField {
  withCountryCode? : boolean 
}

export interface IBankField extends IBaseField {
  // New structure: fields.reference, fields.bank, fields.branch
  fields?: {
    reference?: {
      name?: string;
      label?: {key: string} | {ar: string; en: string};
      placeholder?: string;
      maxLength?: number;
      request?: {
        url: string;
        method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
      };
      response?: {
        bank?: {
          id?: string;
          name?: {
            ar?: string;
            en?: string;
          };
        };
        branch?: {
          id?: string;
          name?: {
            ar?: string;
            en?: string;
          };
        };
      };
      validation?: Array<{
        type: string;
        message?: {key: string} | string;
      }>;
    };
    bank?: {
      name?: string;
      label?: {key: string} | {ar: string; en: string};
      placeholder?: string;
      request?: {
        url: string;
        method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
      };
      response?: {
        id?: string;
        name?: {
          ar?: string;
          en?: string;
        };
      };
      optionsPath?: string;
      validation?: Array<{
        type: string;
        message?: {key: string} | string;
      }>;
    };
    branch?: {
      name?: string;
      label?: {key: string} | {ar: string; en: string};
      placeholder?: string;
      request?: {
        url: string;
        method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
      };
      response?: {
        id?: string;
        name?: {
          ar?: string;
          en?: string;
        };
      };
      optionsPath?: string;
      validation?: Array<{
        type: string;
        message?: {key: string} | string;
      }>;
    };
  };
  // Legacy props for backward compatibility (deprecated)
  referenceCodeFieldName?: string;
  bankFieldName?: string;
  branchFieldName?: string;
  referenceCodeLookupApiUrl?: string;
  countryCode?: string;
  mtoType?: string;
}

export type Field =
  | (IBaseField & {
      type:
        | typeof FIELD_TYPES.TEXT
        | typeof FIELD_TYPES.NUMBER
        | typeof FIELD_TYPES.EMAIL
        | typeof FIELD_TYPES.PASSWORD
        | typeof FIELD_TYPES.DATE
        | typeof FIELD_TYPES.DATETIME
        | typeof FIELD_TYPES.TIME
        | typeof FIELD_TYPES.FILE
        | typeof FIELD_TYPES.HIDDEN
        | typeof FIELD_TYPES.CREDIT_CARD;
    })
  | (ISelectableField & {
      type:
        | typeof FIELD_TYPES.SELECT
        | typeof FIELD_TYPES.MULTI_SELECT
        | typeof FIELD_TYPES.CHECKBOX
        | typeof FIELD_TYPES.RADIO
        | typeof FIELD_TYPES.SWITCH
        | typeof FIELD_TYPES.CHIPS;
    })
  | (IDateRangePickerField & {type: typeof FIELD_TYPES.DATE_RANGE})
  | (ITextAreaField & {type: typeof FIELD_TYPES.TEXTAREA})
  | (IMobileField & {type: typeof FIELD_TYPES.PHONE})
  | (IBankField & {type: typeof FIELD_TYPES.BANK});
