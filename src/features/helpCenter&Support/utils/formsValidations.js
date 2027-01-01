import * as Yup from 'yup';
import i18n from 'src/i18next/i18n';
import {Util} from 'urpay/utils';

class FormsValidations {
  constructor() {}

  ticketValidationSchema = Yup.object().shape({
    date: Yup.date().required(i18n.t('general.messages.1')),
    errorMessage: Yup.string().required(i18n.t('general.messages.1')),
    description: Yup.string().required(i18n.t('general.messages.1')),
  });
  ticketValidationSchemaCard = Yup.object().shape({
    date: Yup.date().required(i18n.t('general.messages.1')),
    description: Yup.string().required(i18n.t('general.messages.1')),
  });

  helpAndSupportLocalTransferSchema = Yup.object().shape({
    iban: Yup.string()
      .required(i18n.t('general.messages.1'))
      .test('match', i18n.t('beneficiaries.messages.4'), function (value) {
        if (value) {
          return Util.Functions.ValidIBAN(value);
        }
        return false;
      }),
    fullName: Yup.string()
      .required(i18n.t('general.messages.1'))
      .test(
        'match',
        i18n.t('beneficiaries.messages.enterCharacters'),
        (value) => {
          const check = new RegExp(/^[\u0621-\u064Aa-zA-Z\s]+$/);
          const isValidFormat = check.test(value);
          return isValidFormat;
        }
      ),
    relationship: Yup.string()
      .nullable()
      .required(i18n.t('general.messages.1')),
    description: Yup.string().required(i18n.t('general.messages.1')),
    bankName: Yup.string(),
  });
}

export const formsValidations = new FormsValidations();
