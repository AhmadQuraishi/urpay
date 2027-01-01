import {SadadBillerDetailsType} from 'src/v2/features/sadad/api/types';

export type IFormValues = {
  provider: string;
  serviceType: string;
  alias?: string;
  number: string;
  billType: SadadBillerDetailsType;
  isSaveFlag: boolean;
}