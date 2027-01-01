// @flow

import getTestId from 'urpay/utils/getTestId';
import type {
  AutoTopupType,
  CreateAutoTopupResType,
  FamilyMemberType,
  FamilyMemberWalletType,
} from '../../../api/family.types';

export type FamilyWalletAutoTopupSchedule = {
  frequency: string,
  time: string,
  recurringDay: string,
  recurringDate: string,
};

type SetStateAction<S> = S | ((prevState: S) => S);
type Dispatch<A> = (value: A) => void;

export type FamilyWalletAutoTopupContext = {
  submitting: boolean,
  setSubmitting: (value: boolean) => void,
  forceResend: boolean,
  setForceResend: (value: boolean) => void,
  activeStep: number,
  setActiveStep: (value: number) => void,
  amount: string,
  setAmount: (value: string) => void,
  currentKid?: FamilyMemberType,
  selectedKids: string[],
  setSelectedKids: (value: string[]) => void,
  schedule: FamilyWalletAutoTopupSchedule,
  setSchedule: Dispatch<SetStateAction<FamilyWalletAutoTopupSchedule>>,
  topupsData?: FamilyMemberWalletType['autoTopupDetails'],
  buttonPressed:
    | 'MONEY'
    | 'FREQUENCY'
    | 'TIME'
    | 'RECURRING_DAY'
    | 'RECURRING_DATE',
  setButtonPressed: (
    value: FamilyWalletAutoTopupContext['buttonPressed']
  ) => void,
  doesAutoTopupExist: boolean,
  autoTopupResult: CreateAutoTopupResType['body']?.['familyAutoTopupConfigCreateResponses'],
  autoTopupMonthDays: Array<{value: string, label: string}>,
};

export type ButtonPressedType =
  | 'MONEY'
  | 'FREQUENCY'
  | 'TIME'
  | 'RECURRING_DAY'
  | 'RECURRING_DATE';

export type AutoTopupMonthlyDay = {value: string, label: string};
