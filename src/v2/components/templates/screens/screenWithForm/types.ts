import {CLOSE_INDICATORS} from 'src/v2/components/molecules/screenHeader/constants';
import {ComputedField, FormConfig} from '../../../organisms/formBuilder/types';
import {IScreenProps} from '../screen';
import {LabelTranslationType} from 'src/v2/components/atoms/text';
type CloseIndicator = keyof typeof CLOSE_INDICATORS;

export interface IScreenWithFormProps<T = any> extends IScreenProps {
  // Form configuration
  formConfig?: FormConfig;

  // Data fetching
  fetchData?: () => Promise<T>;
  fetchFormConfig?: () => Promise<FormConfig>;
  // Form handlers
  onSubmit: (values: T) => Promise<void> | void;
  onValidityChange?: (isValid: boolean) => void;
  onSubmittingChange?: (isSubmitting: boolean) => void;
  onFieldChange?: (fieldName: string, value: any) => void;

  errorView?: React.ReactNode;
  loadingView?: React.ReactNode;
  // Form state
  initialValues?: Record<string, any>;
  computedFields?: ComputedField[];

  submitButtonLabel?: LabelTranslationType;
  headerLabel?: LabelTranslationType;
  subTitleLabel?: LabelTranslationType;
  pageCloseIndicator?: CloseIndicator;
}

export interface IScreenWithFormRef {
  formRef: React.RefObject<any>;
  submitForm: () => void;
  isFormValid: boolean;
  isFormSubmitting: boolean;
}

export interface FormState {
  isFormValid: boolean;
  isFormSubmitting: boolean;
  isLoading: boolean;
  error: string | null;
}
