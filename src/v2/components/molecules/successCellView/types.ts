import { LabelTranslationType, TextSize } from 'src/v2/components/atoms/text';
import { IAmountLabelProps } from 'src/v2/components/atoms/amountLabel';

export interface IKeyValViewProps {
  id: string;
  title?: LabelTranslationType;
  titleSize?: TextSize;
  subtitle?: LabelTranslationType;
  amount?: string | number;
  currency?: string;
  copyable?: boolean;
  amountProps?: IAmountLabelProps;
}
