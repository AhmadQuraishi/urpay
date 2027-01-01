// @flow
import * as Yup from 'yup';
import i18n from '../i18next/i18n';
import {Util} from './index';
import moment from 'moment-hijri';
import {PLAN_TYPE} from 'src/features/takaful/constants';
import {
  dateServerFormat,
  parseDateWithFormat,
} from 'src/features/takaful/utils';
class FormsValidations {
  constructor() {}

  mandatoryValidation = (value) => {
    if (!value || !value?.trim()) {
      return i18n.t('general.messages.1');
    }
  };
  numberAmount = (value) => {
    const numberReg = new RegExp('^[0-9]$');
    return numberReg.test(value);
  };
  mobileValidation: any = Yup.string()
    .required(i18n.t('general.messages.1'))
    .test('format', i18n.t('general.messages.14'), (value) => {
      return Util.Functions.ValidateMobile(value);
    });
  publicRequiredAmount: any = (value) => {
    if (!value || !value?.trim()) {
      return i18n.t('general.messages.1');
    }
    const check = new RegExp('^[+-]?([0-9]+([.][0-9]*)?|[.][0-9]+)$');
    const notZero = value <= 0;
    const isValidFormat = check.test(value) && !notZero;
    if (!isValidFormat) {
      return i18n.t('sendMoney.messages.1');
    }
  };

  numberAmountVal: any = Yup.object().shape({
    amount: this.numberAmount,
    // id: Yup.string().required('Please enter').test('format', 'Please Enter a valid id', (value) => {
    //     const result = Util.Functions.ValidateSaudiID(value);
    //     return result !== -1;
    // }),
  });
  login: any = Yup.object().shape({
    mobile: this.mobileValidation,
    id: Yup.string()
      .required(i18n.t('general.messages.1'))
      .test('format', i18n.t('general.messages.15'), (value) => {
        const result = Util.Functions.ValidateSaudiID(value, true);
        return result !== -1;
      }),
  });
  localBeneficiaryEnterAmount = Yup.object().shape({
    amount: Yup.string()
      .required(i18n.t('general.messages.34'))
      .test('format', i18n.t('general.messages.34'), (value) => {
        return Number(value);
      })

      .test('format', i18n.t('general.messages.56'), (value) => {
        return parseFloat(value) < 100000.01;
      }),
  });
  enterAmount: any = (txnType) => {
    switch (txnType) {
      case Util.Constants.TRANSACTION_REQUEST_TYPES.SEND_MONEY:
      case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_WALLET:
      case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_DYNAMIC_QR:
      case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_STATIC_QR:
      case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MOBILE:
        return Yup.object().shape({
          purposeOfTransfer: Yup.string().required(
            i18n.t('general.messages.1')
          ),
        });
      default:
        return null;
    }
  };

  registration: any = Yup.object().shape({
    id: Yup.string()
      .required(i18n.t('general.messages.1'))
      .test('format', i18n.t('general.messages.15'), (value) => {
        const result = Util.Functions.ValidateSaudiID(value, false);
        return result !== -1;
      }),
    mobile: this.mobileValidation,
    referralCode: Yup.string()
      .test('format', i18n.t('Referral.ErrorInvite.ErrorMsg'), (value) => {
        const regexConfig = Util.RemoteConfig.getRegexConfig();
        const regex = new RegExp(regexConfig?.referralCodeValidation);
        return !value || regex.test(value);
      }),
    // termsAndConditions: Yup.boolean()
    //   .required(i18n.t('general.messages.termsAndConditions'))
    //   .test('format', (value) => {
    //     return value === true;
    //   }),
  });

  changeMobile: any = Yup.object().shape({
    mobile: this.mobileValidation,
  });
  KYC: any = Yup.object().shape(
    {
      employmentStatus: Yup.string()
        .required(i18n.t('general.messages.1'))
        .nullable(),
      incomeRange: Yup.string()
        .required(i18n.t('general.messages.1'))
        .nullable(),
      jobCategory: Yup.string().when(
        'employmentStatus',
        (employmentStat, schema) => {
          const employmentStatus = employmentStat[0];
          if (employmentStatus) {
            if (
              ['Home Maker', 'Retired', 'Student', 'Unemployed'].indexOf(
                employmentStatus
              ) === -1
            ) {
              return schema.required(i18n.t('general.messages.1'));
            } else {
              return schema.nullable();
            }
          }
          return schema.required(i18n.t('general.messages.1'));
        }
      ),
      basicIncomeSource: Yup.string()
        .required(i18n.t('general.messages.1'))
        .nullable(),
      employer: Yup.string().when(
        'employmentStatus',
        (employmentStat, schema) => {
          if (employmentStat?.length > 0) {
            if (
              ['Home Maker', 'Retired', 'Student', 'Unemployed'].indexOf(
                employmentStat[0]
              ) === -1
            ) {
              return schema
                .required(i18n.t('general.messages.1'))
                .min(3, i18n.t('KYC.messages.2'));
            } else {
              return schema.nullable();
            }
          } else {
            return schema.nullable();
          }
        }
      ),
    },
    [
      ['jobCategory', 'employmentStatus'],
      ['employer', 'employmentStatus'],
    ]
  );
  vehicleRegistrationCard: any = Yup.object().shape({
    startDate: Yup.string()
      .required(i18n.t('general.messages.1'))
      .test(
        'is-tomorrow-or-later',
        i18n.t('Takaful.Info.Hint9'),
        function (value) {
          if (!value) return false;
          const inputDate = new Date(value);
          const today = new Date();
          const tomorrow = new Date(today);
          tomorrow.setDate(today.getDate() + 1);

          // Clear time for comparison
          inputDate.setHours(0, 0, 0, 0);
          tomorrow.setHours(0, 0, 0, 0);

          return inputDate.getTime() >= tomorrow.getTime();
        }
      ),
    sequenceNumber: Yup.string()
      .matches(/^[0-9]+$/, i18n.t('Takaful.Info.Hint5'))
      .required(i18n.t('general.messages.1'))
      .test('is-valid-integer-range', i18n.t('Takaful.Info.Hint5'), (value) => {
        if (!value) return false;

        // Check if it's an integer
        if (!/^-?\d+$/.test(value)) return false;

        const num = Number(value);

        // Check range
        return num >= -2147483648 && num <= 2147483647;
      }),
    expectedVehicleValue: Yup.string()
      .matches(/^\d+(\.\d{1,2})?$/, i18n.t('Takaful.Info.Hint5'))
      .required(i18n.t('general.messages.1')),

    trailerValue: Yup.string().when(
      ['haveTrailer'],
      ([haveTrailer], schema) => {
        return haveTrailer === 1
          ? schema.nullable()
          : schema
              .required(i18n.t('general.messages.1'))
              .matches(/^[0-9]+$/, i18n.t('Takaful.Info.Hint5'));
      }
    ),
    ownerID: Yup.string().when(
      ['transferOwnership'],
      ([transferOwnership], schema) => {
        return transferOwnership == 1
          ? schema.nullable()
          : schema
              .required(i18n.t('general.messages.1'))
              .matches(/^[0-9]+$/, i18n.t('Takaful.Info.Hint5'))
              .min(10, i18n.t('Takaful.Driver.ErrorMsg5'))
              .test('format', i18n.t('Takaful.Driver.ErrorMsg5'), (value) => {
                let notValid = true;
                if (!/^[12]/.test(value)) {
                  notValid = false;
                }

                return notValid;
              });
      }
    ),
  });
  vehicleCustomsCard: any = Yup.object().shape({
    startDate: Yup.string()
      .required(i18n.t('general.messages.1'))
      .test(
        'is-tomorrow-or-later',
        i18n.t('Takaful.Info.Hint9'),
        function (value) {
          if (!value) return false;
          const inputDate = new Date(value);
          const today = new Date();
          const tomorrow = new Date(today);
          tomorrow.setDate(today.getDate() + 1);

          // Clear time for comparison
          inputDate.setHours(0, 0, 0, 0);
          tomorrow.setHours(0, 0, 0, 0);

          return inputDate.getTime() >= tomorrow.getTime();
        }
      ),
    productionYear: Yup.string().required(i18n.t('general.messages.1')),
    customsCardNumber: Yup.string()
      // .matches(/^\d{1,2}(-\d{1,2})?(-\d+)?$/, i18n.t('Takaful.Info.Hint4'))
      .required(i18n.t('general.messages.1')),
    expectedVehicleValue: Yup.string()
      .matches(/^[0-9]+$/, i18n.t('Takaful.Info.Hint5'))
      .required(i18n.t('general.messages.1')),
    trailerValue: Yup.string().when(
      ['haveTrailer'],
      ([haveTrailer], schema) => {
        return haveTrailer === 1
          ? schema.nullable()
          : schema.required(i18n.t('general.messages.1'));
      }
    ),
  });
  customizationPlan: any = Yup.object().shape({
    // deductibleAmount: Yup.string().when('productCode', {
    //   is: (val: string) => {
    //     console.log(val,'vaaal');
    //     val !== PLAN_TYPE.TPL},
    //   then: (schema) => schema.required(i18n.t('general.messages.1')),
    //   otherwise: (schema) => schema.nullable(),
    // }),
  });

  yakeen: any = Yup.object().shape({
    date: Yup.string().required(i18n.t('general.messages.1')),
  });

  selaTopUp: any = Yup.object().shape({
    activityName: Yup.string().test(
      'match',
      i18n.t('general.messages.1'),
      function (value) {
        if (this.parent.saved === 'true') {
          return value !== undefined;
        } else {
          return true;
        }
      }
    ),

    amount: Yup.string()
      .required(i18n.t('general.messages.1'))
      .min(1, i18n.t('sela.messages.5'))
      .test('format', i18n.t('sela.messages.5'), (value) => {
        const check = new RegExp('^[+-]?([0-9]+([.][0-9]*)?|[.][0-9]+)$');
        const notZero = value <= 0;
        const isValidFormat = check.test(value) && !notZero;
        return isValidFormat;
      })
      .nullable(),
  });

  selaLinkActivity: any = Yup.object().shape({
    selaQRAlias: Yup.string().required(i18n.t('general.messages.1')),
  });

  mgCancel = Yup.object().shape({
    reason: Yup.string().required(i18n.t('general.messages.1')),
  });

  addCard: any = Yup.object().shape({
    cardHolderName: Yup.string()
      .required(i18n.t('general.messages.1'))
      .test('format', i18n.t('topUp.messages.25'), (value) => {
        const check = new RegExp(/^[a-zA-Z\s]*$/);
        const isValidFormat = check.test(value);
        return isValidFormat;
      }),
    cardNumber: Yup.string()
      .min(16, i18n.t('general.messages.21'))
      .max(19)
      .required(i18n.t('general.messages.1'))
      .test('format', i18n.t('general.messages.31'), (value) => {
        return (
          Util.Functions.GetCreditCardType(value?.replace(/\s+/g, '')) !==
          undefined
        );
      })
      .test('match', i18n.t('general.messages.36'), function (value) {
        return Util.Functions.ValidURPayCard(value?.replace(/\s+/g, ''));
      }),
    expiry: Yup.string()
      .test('format', i18n.t('general.messages.17'), (value) => {
        const currentYear = new Date().getFullYear().toString().substr(-2);
        const checkNumber = new RegExp('^[0-9]{2}/*[0-9]{2}$', 'g');
        const isValidFormat = checkNumber.test(value);
        if (isValidFormat === false) {
          return false;
        }
        const [month, year] = value.split('/');
        if (
          parseInt(month) > 12 ||
          month < 1 ||
          parseInt(year) < parseInt(currentYear)
        ) {
          return false;
        }
        return true;
      })
      .required(i18n.t('general.messages.1')),
    cvv: Yup.string()
      .required(i18n.t('general.messages.1'))
      .min(3, i18n.t('general.messages.18'))
      .max(3, i18n.t('general.messages.18')),
  });

  addCardTopup: any = Yup.object().shape({
    saveCard: Yup.boolean().default(false),
    cardHolderName: Yup.string()
      .required(i18n.t('general.messages.1'))
      .test('format', i18n.t('topUp.messages.25'), (value) => {
        const check = new RegExp(/^[a-zA-Z\s]*$/);
        return check.test(value);
      }),
    cardNumber: Yup.string()
      .min(16, i18n.t('general.messages.21'))
      .max(19)
      .required(i18n.t('general.messages.1'))
      .test('format', i18n.t('general.messages.31'), (value) => {
        return (
          Util.Functions.GetCreditCardType(value?.replace(/\s+/g, '')) !==
          undefined
        );
      })
      .test('match', i18n.t('general.messages.36'), function (value) {
        return Util.Functions.ValidURPayCard(value?.replace(/\s+/g, ''));
      }),
    expiry: Yup.string()
      .test('format', i18n.t('general.messages.17'), (value) => {
        const currentYear = new Date().getFullYear().toString().substr(-2);
        const checkNumber = new RegExp('^[0-9]{2}/*[0-9]{2}$', 'g');
        const isValidFormat = checkNumber.test(value);
        if (isValidFormat === false) {
          return false;
        }
        const [month, year] = value.split('/');
        if (
          parseInt(month) > 12 ||
          month < 1 ||
          parseInt(year) < parseInt(currentYear)
        ) {
          return false;
        }
        return true;
      })
      .required(i18n.t('general.messages.1')),
    cardAlias: Yup.string().when('saveCard', {
      is: true,
      then: () =>
        Yup.string()
          .trim()
          .required(i18n.t('general.messages.1'))
          .max(30, i18n.t('general.messages.54', {max: 30})),
      otherwise: () => Yup.string().nullable().notRequired(),
    }),
  });

  localURPay: any = Yup.object().shape({
    mobile: this.mobileValidation,
  });

  //todo validate iban
  walletToBank: any = Yup.object().shape({
    // bankCode: Yup.string().required(i18n.t('general.messages.1')),
    iban: Yup.string()
      .required(i18n.t('general.messages.1'))
      .test('match', i18n.t('beneficiaries.messages.4'), function (value) {
        if (value) {
          return Util.Functions.ValidIBAN(value);
        }
        return false;
      }),
    //other:Yup.string().required(i18n.t('general.messages.1')).max(50,i18n.t('general.messages.54',{max:50})),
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
    nickname: Yup.string()
      .required(i18n.t('general.messages.1'))
      .test('match', i18n.t('general.messages.1'), function (value) {
        if (this.parent.isSaved === 'true') {
          return value !== undefined;
        } else {
          return true;
        }
      })
      .max(15, i18n.t('general.messages.54', {max: 15})),
  });

  requestMoney: any = Yup.object().shape({
    comment: Yup.string().nullable(),
  });

  internationalTransfer: any = Yup.object().shape({
    country: Yup.string().required(i18n.t('beneficiaries.messages.22')),
  });
  dispute: any = Yup.object().shape({
    reasonForDispute: Yup.string().required(i18n.t('cards.messages.63')),
    disputeDescription: Yup.string().required(i18n.t('cards.messages.64')),
  });
  promoCode = Yup.string();

  baseAddressSchema = (cityList: Array<{label: string; value: string}>) => ({
    buildingNo: Yup.string()
      .required(i18n.t('general.messages.1'))
      .min(4, i18n.t('cards.messages.36'))
      .max(4, i18n.t('cards.messages.36'))
      .test('format', i18n.t('cards.messages.36'), (value) =>
        value ? /^\d+$/.test(value) : true
      ),

    unitNO: Yup.string()
      .required(i18n.t('general.messages.1'))
      .min(1, i18n.t('general.messages.unitNOValidation'))
      .max(10, i18n.t('general.messages.unitNOValidation'))
      .test('format', i18n.t('cards.messages.38'), (value) =>
        value ? /^\d+$/.test(value) : true
      ),

    city: Yup.string()
      .oneOf(
        cityList?.map((city) => city.value),
        i18n.t('general.messages.39')
      )
      .required(i18n.t('general.messages.39')),

    district: Yup.string()
      .required(i18n.t('general.messages.1'))
      .min(1, i18n.t('general.messages.districtValidation'))
      .max(35, i18n.t('general.messages.districtValidation'))
      .matches(/^\s*\S+(?:\s+\S+)*\s*$/, i18n.t('general.messages.1')),

    streetName: Yup.string()
      .required(i18n.t('general.messages.1'))
      .min(1, i18n.t('general.messages.streetValidation'))
      .max(35, i18n.t('general.messages.streetValidation'))
      .matches(/^\s*\S+(?:\s+\S+)*\s*$/, i18n.t('general.messages.1')),

    postalCode: Yup.string()
      .required(i18n.t('general.messages.1'))
      .min(5, i18n.t('cards.messages.37'))
      .max(5, i18n.t('cards.messages.37'))
      .test('format', i18n.t('cards.messages.37'), (value) =>
        value ? /^[0-9]*$/.test(value) : true
      ),

    additionalNo: Yup.string()
      .required(i18n.t('general.messages.1'))
      .min(4, i18n.t('cards.messages.36'))
      .max(4, i18n.t('cards.messages.36'))
      .test('format', i18n.t('cards.messages.36'), (value) =>
        value ? /^[0-9]*$/.test(value) : true
      ),
  });

  address(
    cityList: Array<{label: string; value: string}>
  ): Yup.ObjectSchema<any> {
    return Yup.object().shape({
      ...this.baseAddressSchema(cityList),
      region: Yup.string()
        .required(i18n.t('general.messages.1'))
        .nullable()
        .min(1, i18n.t('general.messages.regionValidation'))
        .max(50, i18n.t('general.messages.regionValidation'))
        .matches(/^\s*\S+(?:\s+\S+)*\s*$/, i18n.t('general.messages.1')),
    });
  }

  nonEligibleAddress(
    cityList: Array<{label: string; value: string}>
  ): Yup.ObjectSchema<any> {
    return Yup.object().shape({
      ...this.baseAddressSchema(cityList),
    });
  }

  cvv: any = Yup.object().shape({
    cvv: Yup.string()
      .min(3, i18n.t('general.messages.18'))
      .max(3, i18n.t('general.messages.18'))
      .required(i18n.t('general.messages.1'))
      .test('format', i18n.t('cards.messages.36'), (value) => {
        const check = new RegExp('^[0-9]*$');
        const isValidFormat = check.test(value);
        return isValidFormat;
      })
      .nullable(),
  });
  city: any = Yup.object().shape({
    city: Yup.string().required(i18n.t('general.messages.39')).nullable(),
  });

  requestCardReplacment: any = Yup.object().shape({
    reasonForReplacement: Yup.string()
      .required(i18n.t('general.messages.1'))
      .nullable(),
  });
  digitalProduct: any = Yup.object().shape({
    category: Yup.string()
      .required(i18n.t('digitalMarketplace.pleaseSelect'))
      .nullable(),
    product: Yup.string()
      .required(i18n.t('digitalMarketplace.pleaseSelect'))
      .nullable(),
  });
  editBeneficiary: any = Yup.object().shape({
    fullName: Yup.string().required(i18n.t('general.messages.1')),
    relationship: Yup.string().required(i18n.t('general.messages.1')),
  });

  createGroupExpense: any = Yup.object().shape({
    groupName: Yup.string().required(
      i18n.t('expenses.messages.createGroupNameValidation')
    ),
    // img: Yup.string().required(
    //   i18n.t('expenses.messages.createGroupImgValidation'),
    // ),
  });

  addNewNumberName: any = Yup.object().shape({
    name: Yup.string().required(
      i18n.t('expenses.messages.addNewNumberNameValidation')
    ),
    isUrpay: Yup.boolean().required(),
  });
  addCarValidation: any = Yup.object().shape({
    carBrand: Yup.string().required(i18n.t('foodPickup.messages.7')).nullable(),
    carType: Yup.string().required(i18n.t('foodPickup.messages.7')).nullable(),
    carColor: Yup.string().required(i18n.t('foodPickup.messages.7')).nullable(),
    digitsField: Yup.string()
      .matches(
        /^(\d\s){0,3}\d$|^[\u0660-\u0669]((\s[\u0660-\u0669]){0,3})$/,
        i18n.t('foodPickup.messages.10')
      )
      .required(i18n.t('foodPickup.messages.8')),
    lettersField: Yup.string()
      .matches(
        /^(([a-zA-Z]\s){0,2}[a-zA-Z]|([\u0621-\u064A]\s){0,2}[\u0621-\u064A])$/,
        i18n.t('foodPickup.messages.11')
      )
      .required(i18n.t('foodPickup.messages.8')),
    nickName: Yup.string().required(i18n.t('foodPickup.messages.8')),
  });

  sadadBills: any = Yup.object().shape({
    amount: Yup.string()
      .required(i18n.t('sadad.amountValidationMsg'))
      .nullable(),
  });
  moiForm: any = Yup.object().shape({
    category: Yup.string().required(i18n.t('general.messages.1')),
    service: Yup.string().required(i18n.t('general.messages.1')),
  });
  moiFormV2: any = Yup.object().shape({
    category: Yup.object().required(i18n.t('general.messages.1')),
    service: Yup.object().required(i18n.t('general.messages.1')),
  });
  payLaborSalaryType: any = Yup.object().shape({
    salaryType: Yup.string().required(i18n.t('general.messages.1')),
  });
  payLaborFullSalary: any = Yup.object().shape({
    salaryType: Yup.string().required(i18n.t('general.messages.1')),
    salaryStartDate: Yup.string().required(i18n.t('general.messages.1')),
    // salaryType: Yup.string().required(i18n.t('general.messages.1')),
    from: Yup.string().required(i18n.t('general.messages.1')),
    to: Yup.string().required(i18n.t('general.messages.1')),
    // salaryType: Yup.string().required(i18n.t('general.messages.1')),
    // salaryStartDate: Yup.string().required(i18n.t('general.messages.1')),
    amountDeduction: Yup.string().required(i18n.t('general.messages.1')),
    deductionReason: Yup.string().required(i18n.t('general.messages.1')),
  });
  payLaborAdvancedSalary: any = Yup.object().shape({
    salaryType: Yup.string().required(i18n.t('general.messages.1')),
    from: Yup.string().required(i18n.t('general.messages.1')),
    to: Yup.string().required(i18n.t('general.messages.1')),
  });
  payLaborDeductedSalary: any = Yup.object().shape({
    salaryType: Yup.string().required(i18n.t('general.messages.1')),
    salaryStartDate: Yup.string().required(i18n.t('general.messages.1')),
    amountDeduction: Yup.string().required(i18n.t('general.messages.1')),
    deductionReason: Yup.string().required(i18n.t('general.messages.1')),
    // deductionReasonText: Yup.string().required(i18n.t('general.messages.1')),
  });
  validateHijriDateAge = (date: string, isHijri: boolean): boolean => {
    let userGregorianDate: string;

    if (isHijri) {
      const [day, month, year] = date.split('.').map(Number);
      const hijriDate = parseDateWithFormat(
        `${year}-${month}-${day}`,
        'iYYYY-iMM-iDD'
      );
      userGregorianDate = dateServerFormat(hijriDate);
    } else {
      userGregorianDate = dateServerFormat(date);
    }

    const now = moment().locale('en');
    const userDate = parseDateWithFormat(userGregorianDate, 'YYYY-MM-DD');

    const ageInYears = now.diff(userDate, 'years');

    return ageInYears >= 18;
  };

  policyHolderForm: any = Yup.object().shape({
    holderID: Yup.string()
      .required(i18n.t('Takaful.Info.Hint3'))
      .test('format', i18n.t('Takaful.Info.Hint3'), (value) => {
        if (!value || !/^[12]/.test(value)) {
          return false;
        }
        const result = Util.Functions.ValidateSaudiID(value, true);
        return result !== -1;
      }),

    dateOfBirth: Yup.string().when(['isHijriDate'], ([isHijriDate], schema) => {
      if (isHijriDate) {
        return schema
          .required(i18n.t('Takaful.Insue.ErrorMsg2'))
          .matches(
            /^(\d{2})\.(\d{2})\.(\d{4})$/,
            i18n.t('Takaful.Insue.ErrorMsg1')
          )
          .test('format', i18n.t('Takaful.Insue.ErrorMsg1'), (value) => {
            if (value) {
              return this.validateHijriDateAge(value, true);
            }
            return false;
          });
      }
      return schema
        .required(i18n.t('Takaful.Insue.ErrorMsg2'))
        .test('format', i18n.t('Takaful.Insue.ErrorMsg1'), (value) => {
          if (value) {
            return this.validateHijriDateAge(value, false);
          }
          return false;
        });
    }),
    email: Yup.string()
      .required(i18n.t('Takaful.Info.Hint1'))
      .test('valid-email', i18n.t('Takaful.Info.Hint1'), (value) => {
        if (!value) return false;
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        return emailRegex.test(value);
      }),
  });

  //TODO : ENHANCE THIS depending on the fielded validation
  addingDriverForm: any = Yup.object().shape({
    driverNationalID: Yup.string()
      .required(i18n.t('Takaful.Insue.ErrorMsg2'))
      .test(
        'not-policy-holder',
        i18n.t('Takaful.Insue.ErrorMsg1'),
        function (value) {
          const {policyHolderID} = this.parent;
          if (!value || !policyHolderID) return true;
          return value !== policyHolderID;
        }
      )
      .test('starts-with-1-or-2', i18n.t('Takaful.Info.Hint3'), (value) => {
        return /^[12]/.test(value);
      }),
    driverDateOfBirth: Yup.string().required(i18n.t('general.messages.1')),
    policyHolderID: Yup.string().nullable(),
  });

  ticketValidationSchema: any = Yup.object().shape({
    date: Yup.date().required(i18n.t('general.messages.1')),
    errorMessage: Yup.string().required(i18n.t('general.messages.1')),
    description: Yup.string().required(i18n.t('general.messages.1')),
  });
  ticketValidationSchemaCard: any = Yup.object().shape({
    date: Yup.date().required(i18n.t('general.messages.1')),
    description: Yup.string().required(i18n.t('general.messages.1')),
  });
  loyaltyOnboarding: any = Yup.object().shape({
    email: Yup.string()
      .required(i18n.t('Mokafaa.Enroll2.ErrorHint1'))
      .matches(
        /^[a-zA-Z0-9._+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,24}$/,
        i18n.t('Mokafaa.Enroll2.ErrorHint2')
      )
      .email(i18n.t('Mokafaa.Enroll2.ErrorHint2')),
    confirmEmail: Yup.string()
      .required(i18n.t('general.messages.1'))
      .test(
        'customValidation',
        i18n.t('Mokafaa.Enroll2.ErrorHint'),
        function (value) {
          const {email} = this.parent;
          if (email.toLowerCase() === value.toLowerCase()) {
            return true;
          } else if (!value) {
            return false;
          }
          return false;
        }
      ),
  });
  helpAndSupportLocalTransferSchema: any = Yup.object().shape({
    // bankCode: Yup.string().required(i18n.t('general.messages.1')),
    iban: Yup.string()
      .required(i18n.t('general.messages.1'))
      .test('match', i18n.t('beneficiaries.messages.4'), function (value) {
        if (value) {
          return Util.Functions.ValidIBAN(value);
        }
        return false;
      }),
    //other:Yup.string().required(i18n.t('general.messages.1')).max(50,i18n.t('general.messages.54',{max:50})),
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

  addBillValidationSchema: any = Yup.object().shape({
    serviceType: Yup.string().required(),
    provider: Yup.string().required(),
    billType: Yup.object().required(i18n.t('general.messages.1')),
    number: Yup.string()
      .matches(/^[0-9]+$/, i18n.t('sadad.numberOnly'))
      .required(i18n.t('sadad.required'))
      .when(['billType', 'provider'], ([billType, provider], schema) => {
        const min = provider === '001' ? 9 : parseInt(billType?.lengthMin) || 0;
        const max = parseInt(billType?.lengthMax) || 50;
        return schema
          .min(min, `${i18n.t('sadad.min')} ${min} ${i18n.t('sadad.digits')}`)
          .max(max, `${i18n.t('sadad.max')} ${max} ${i18n.t('sadad.digits')}`);
      }),
    alias: Yup.string().when('isSaveFlag', {
      is: (val) => val === true || val === 'true',
      then: (schema) =>
        schema
          .max(20, i18n.t('sadad.maxLengthMsg'))
          .matches(
            /^[0-9a-zA-Zء-ي ]+$/,
            i18n.t('sadad.billerAliasValidationTxt')
          )
          .required(i18n.t('sadad.required')),
      otherwise: (schema) => schema.nullable(),
    }),
  });
  transFastAmendAllCountriesSchema: any = Yup.object().shape({
    fullName: Yup.string()
      .required(i18n.t('general.messages.1'))
      .max(101)
      .test('match', i18n.t('general.messages.validValue'), (value) => {
        const check = new RegExp(
          '^[a-zA-Z_ ء-ي]{1,50}(?: +[a-zA-Z_ ء-ي]{1,50})+$'
        );
        return check.test(value);
      }),
  });

  transFastAmendSchema: any = Yup.object().shape({
    firstName: Yup.string()
      .required(i18n.t('general.messages.1'))
      .test('match', i18n.t('general.messages.validValue'), (value) => {
        const check = new RegExp(`^[a-zA-Z_ ء-ي]{1,50}$`);
        const isValidFormat = check.test(value);
        console.log(' in firstName!!!');
        return isValidFormat;
      }),
    middleName: Yup.string()
      .required(i18n.t('general.messages.1'))
      .test('match', i18n.t('general.messages.validValue'), (value) => {
        const check = new RegExp(`^[a-zA-Z_ ء-ي]{1,50}$`);
        const isValidFormat = check.test(value);
        return isValidFormat;
      }),
    lastName: Yup.string()
      .required(i18n.t('general.messages.1'))
      .test('match', i18n.t('general.messages.validValue'), (value) => {
        const check = new RegExp(`^[a-zA-Z_ ء-ي]{1,50}$`);
        const isValidFormat = check.test(value);
        return isValidFormat;
      }),
    secondLastName: Yup.string()
      .required(i18n.t('general.messages.1'))
      .test('match', i18n.t('general.messages.validValue'), (value) => {
        const check = new RegExp(`^[a-zA-Z_ ء-ي]{1,50}$`);
        const isValidFormat = check.test(value);
        return isValidFormat;
      }),
  });
}

export default FormsValidations;
