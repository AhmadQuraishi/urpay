import * as Yup from 'yup';
import {SCHEDULE_FR} from './constants';
import i18n from 'src/i18next/i18n';

export const scheduleValidationSchema: any = Yup.object().shape({
  frequency: Yup.string().required(i18n.t('validation.frequencyRequired')),

  executionDay: Yup.string().when('frequency', {
    is: (val) => val === SCHEDULE_FR.MONTHLY,
    then: () =>
      Yup.string().required(i18n.t('validation.executionDayRequired')),
    otherwise: () => Yup.string().notRequired(),
  }),

  executionDate: Yup.date()
    .nullable()
    .when('frequency', {
      is: (val) => val === SCHEDULE_FR.ONCE,
      then: () =>
        Yup.date()
          .typeError(i18n.t('validation.executionDateRequired'))
          .required(i18n.t('validation.executionDateRequired')),
      otherwise: () => Yup.date().notRequired().nullable(),
    }),

  weekDay: Yup.string().when('frequency', {
    is: (val) => [SCHEDULE_FR.WEEKLY, SCHEDULE_FR.BIWEEKLY].includes(val),
    then: () => Yup.string().required(i18n.t('validation.dayOfWeekRequired')),
    otherwise: () => Yup.string().notRequired(),
  }),

  startDate: Yup.date()
    .nullable()
    .when('frequency', {
      is: (val) => val !== SCHEDULE_FR.ONCE,
      then: () =>
        Yup.date()
          .typeError(i18n.t('validation.startDateRequired'))
          .required(i18n.t('validation.startDateRequired')),
      otherwise: () => Yup.date().notRequired().nullable(),
    }),

  endDate: Yup.date()
    .nullable()
    .when('frequency', {
      is: (val) => val !== SCHEDULE_FR.ONCE,
      then: () =>
        Yup.date()
          .typeError(i18n.t('validation.endDateRequired'))
          .required(i18n.t('validation.endDateRequired')),
      otherwise: () => Yup.date().notRequired().nullable(),
    }),
});
