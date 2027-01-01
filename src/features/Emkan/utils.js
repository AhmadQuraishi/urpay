//@flow

import moment from 'moment';
import {AppStylesV2} from '../../AppV2.style.ts';
import Const from './constant';
import type {
  EmkanApplicationStep,
  MonthlyExpensesType,
  StepperContentType,
} from './types';
import i18n from 'src/i18next/i18n.js';
import type {HeaderProps} from '../sadad/components/confirmationHeader';

export const getStepperContent = (
  activeStep: number,
  isSGV: boolean
): StepperContentType => {
  if (isSGV && activeStep > 0) {
    activeStep += 1;
  }

  switch (activeStep) {
    case 0:
      return {
        title: 'Emkan.PersInfo.Title',
        description: 'Emkan.PersInfo.Description',
        hint: 'Emkan.PersInfo.Hint1',
      };
    case 1:
      return {
        title: 'Emkan.EmoInfo.Title',
        description: 'Emkan.EmoInfo.Description',
        hint: 'Emkan.PersInfo.Hint2',
      };
    case 2:
      return {
        title: 'Emkan.IncomeInfo.Title',
        description: 'Emkan.IncomeInfo.Description',
        hint: 'Emkan.PersInfo.Hint3',
      };
    case 3:
      return {
        title: 'Emkan.MonExp.Title',
        description: 'Emkan.MonExp.Description',
        hint: 'Emkan.PersInfo.Hint4',
      };
    default:
      return {title: '', description: '', hint: ''};
  }
};

export const getMonthlyExpensesAmount = (
  values: Omit<
    MonthlyExpensesType,
    'familyMembersWithEducationalFees' | 'loanWithOtherBank',
  >
): number => {
  const amount = Object.values(values)
    .map(Number)
    .reduce((a, b) => a + b, 0);

  return amount;
};

export const formatMobileNumber = (mobileNumber: string): string => {
  if (mobileNumber.length !== 10) {
    return 'Invalid mobile number';
  }

  return `${mobileNumber.substring(0, 2)}XXXX${mobileNumber.substring(6)}`;
};

export const adjustStepsForSGV = (
  isSGV: boolean,
  isApplicationId: boolean
): Partial<Record<EmkanApplicationStep, number>> => {
  const adjustedSteps: Partial<Record<EmkanApplicationStep, number>> = {};

  if (isApplicationId) {
    adjustedSteps.REQUIRED_FILES = 0;
    adjustedSteps.APPLICATION_SUCCESS = 1;
    return adjustedSteps;
  }

  Object.entries(Const.STEPS).forEach(([key, value]) => {
    if (isSGV && key === 'EMPLOYER_INFORMATION') {
      return;
    }

    if (value === 0) {
      adjustedSteps[key] = value;
    } else if (isSGV && Number(value) > 1) {
      adjustedSteps[key] = Number(value) - 1;
    } else {
      adjustedSteps[key] = Number(value);
    }
  });

  return adjustedSteps;
};

export const translateStatus = (status: string): {color: string} => {
  switch (status) {
    case 'INC':
    case 'SDC':
      return {
        color: AppStylesV2.content_paragraph,
      };
    case 'APC':
    case 'COM':
      return {
        color: AppStylesV2.content_positive,
      };
    case 'REJ':
    case 'DEC':
    case 'CNC':
      return {color: AppStylesV2.content_negative};
    case 'DDD':
      return {color: AppStylesV2.content_warning};

    default:
      return {
        color: AppStylesV2.content_warning,
      };
  }
};

export const formattedDate: string = moment().format('DD.MM.YYYY');

export const onboardingHeaderConfig: HeaderProps = {
  headerText: i18n.t('Emkan.Onboarding.Header'),
  withDefaultLeftIcon: false,
  withDefaultRightIcon: true,
};
