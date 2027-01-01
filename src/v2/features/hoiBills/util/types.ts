import {LabelTranslationType} from 'src/v2/components/atoms/text';

export type DynamicFieldType = {
  key: string;
  label: LabelTranslationType;
  placeholder: LabelTranslationType;
  required: boolean;
  keyboardType?: 'default' | 'number-pad';
};
