import * as Yup from 'yup';

export const getValidationSchema = (t) =>
  Yup.object({
    poi: Yup.string().required(t('validation.required')),
    dob: Yup.string().required(t('validation.required')),
    mobile: Yup.string().required(t('validation.required')),
    name: Yup.string()
      .trim()
      .required(t('validation.required'))
      .min(2, t('neopC&P.Vlidation.ErrorMsg5'))
      .max(100, t('neopC&P.Vlidation.ErrorMsg5')),
    arabicName: Yup.string().trim().optional(),
    age: Yup.string()
      .required(t('validation.required'))
      .matches(/^\d+$/, t('validation.required')),
    maritalStatus: Yup.string().required(t('validation.required')),
    passport: Yup.string()
      .trim()
      .required(t('validation.required'))
      .matches(/^[A-Za-z0-9]{6,12}$/, t('neopC&P.Vlidation.ErrorMsg2')),
    email: Yup.string()
      .trim()
      .required(t('validation.required'))
      .email(t('neopC&P.Vlidation.ErrorMsg4')),
  });
