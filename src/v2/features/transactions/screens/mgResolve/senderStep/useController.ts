import {useCallback, useContext, useMemo, useRef, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {useSelector} from 'react-redux';
import moment from 'moment';
import {getUserDetails, getUserMobile} from 'urpay/redux/redux.selectors';
import {Util} from 'urpay/utils';
import {FormConfig} from 'src/v2/components/organisms/formBuilder/types';
import {
  FIELD_TYPES,
  VALIDATION_TYPES,
} from 'src/v2/components/organisms/formBuilder/constants';
import {MgResolveContext} from '../context';
import {MgResolveScreenNames} from '../types';
import languageUtil from 'src/util/languageUtil';

const useController = () => {
  const {t} = useTranslation();
  const context = useContext(MgResolveContext);
  const consumerDetails = useSelector(getUserDetails);
  const userMobile = useSelector(getUserMobile);

  const formRef = useRef<any>(null);
  const [loading, setLoading] = useState(false);
  const [isFormValid, setIsFormValid] = useState(false);

  if (!context) {
    throw new Error('SenderInfoStep must be used within MgResolveContext');
  }

  const {
    senderData,
    setSenderData,
    setActiveStep,
    goToNext,
    goToScreen,
    close,
    isWU,
  } = context;

  // Get occupation list
  const occupationList = useMemo(
    () =>
      Util.Functions.getStrapiList('003')?.map((v: any) => ({
        value: isWU ? v.val5 + '' : v.name_en,
        label: languageUtil.translate({
          en: v.name_en,
          ar: v.name_ar,
        }),
      })),
    [isWU]
  );

  // Get occupation value from consumerDetails
  const UNEMPLOYMENT_LABEL = 'Unemployed/ Homemaker';
  const UNEMPLOYMENT_LABEL_VAL5 = '67';

  const occupation = useMemo(() => {
    if (consumerDetails?.jobCategory) {
      const job = Util.Functions.getStrapiList('003')?.find(
        (v: any) => v.val5 === consumerDetails?.jobCategory
      );
      return isWU ? job?.val5 : job?.name_en;
    } else {
      return isWU ? UNEMPLOYMENT_LABEL_VAL5 : UNEMPLOYMENT_LABEL;
    }
  }, [consumerDetails?.jobCategory, isWU]);

  // Check if country of birth should be disabled
  const shouldCountryOfBirthDisable = useMemo(
    () =>
      consumerDetails?.nationality &&
      Util.Constants.CETIZENSHIP_MONEYGRAM_RESOLVE.find(
        (v: any) => v.value === consumerDetails?.nationality
      ),
    [consumerDetails?.nationality]
  );

  // Form configuration
  const formConfig: FormConfig = useMemo(
    () => ({
      id: 'mgResolveSenderForm',
      sections: [
        {
          name: 'senderInfo',
          order: 0,
          fields: [
            {
              name: 'firstName',
              label: {key: 'moneyGram.firstName'},
              type: FIELD_TYPES.TEXT,
              placeholder: '', // Empty when disabled - shows actual value
              disabled: true,
              order: 0,
            },
            {
              name: 'fatherName',
              label: {
                key: isWU ? 'WesterenUnion.MiddleName' : 'moneyGram.fatherName',
              },
              type: FIELD_TYPES.TEXT,
              placeholder: consumerDetails?.nameEn?.fatherName
                ? ''
                : t('beneficiaries.pleaseEnter'),
              disabled: !!consumerDetails?.nameEn?.fatherName,
              validation: consumerDetails?.nameEn?.fatherName
                ? []
                : [
                    {
                      type: VALIDATION_TYPES.REQUIRED,
                      message: t('general.pleaseEnter'),
                    },
                    {
                      type: VALIDATION_TYPES.PATTERN,
                      pattern: '^[a-zA-Z ]{0,50}$',
                      message: t('general.messages.validValue'),
                    },
                  ],
              order: 1,
            },
            {
              name: 'grandFatherName',
              label: {
                key: isWU
                  ? 'WesterenUnion.ThirdName'
                  : 'moneyGram.grandFatherName',
              },
              type: FIELD_TYPES.TEXT,
              placeholder: consumerDetails?.nameEn?.grandFatherName
                ? ''
                : t('beneficiaries.pleaseEnter'),
              disabled: !!consumerDetails?.nameEn?.grandFatherName,
              validation: consumerDetails?.nameEn?.grandFatherName
                ? []
                : [
                    {
                      type: VALIDATION_TYPES.REQUIRED,
                      message: t('general.pleaseEnter'),
                    },
                    {
                      type: VALIDATION_TYPES.PATTERN,
                      pattern: '^[a-zA-Z ]{0,50}$',
                      message: t('general.messages.validValue'),
                    },
                  ],
              order: 2,
            },
            {
              name: 'lastName',
              label: {key: 'moneyGram.lastName'},
              type: FIELD_TYPES.TEXT,
              placeholder: consumerDetails?.nameEn?.familyName
                ? ''
                : t('beneficiaries.pleaseEnter'),
              disabled: !!consumerDetails?.nameEn?.familyName,
              validation: consumerDetails?.nameEn?.familyName
                ? []
                : [
                    {
                      type: VALIDATION_TYPES.REQUIRED,
                      message: t('general.pleaseEnter'),
                    },
                    {
                      type: VALIDATION_TYPES.PATTERN,
                      pattern: '^[a-zA-Z ]{0,50}$',
                      message: t('general.messages.validValue'),
                    },
                  ],
              order: 3,
            },
            {
              name: 'occupation',
              label: {
                key: isWU ? 'WesterenUnion.Occupation' : 'moneyGram.Occupation',
              },
              type: FIELD_TYPES.SELECT,
              placeholder: t('general.pleaseSelect'),
              modalTitle: t('moneyGram.Occupation'),
              options: occupationList,
              disabled: true,
              order: 4,
            },
            {
              name: 'citizenship',
              label: {
                key: isWU
                  ? 'WesterenUnion.Sendercitizenship'
                  : 'moneyGram.citizenship',
              },
              type: FIELD_TYPES.SELECT,
              placeholder: '', // Empty when disabled - shows actual value
              modalTitle: t('moneyGram.citizenship'),
              options: Util.Constants.CETIZENSHIP_MONEYGRAM_RESOLVE.map(
                (item: any) => ({
                  label: item.label,
                  value: item.value,
                })
              ),
              disabled: true,
              order: 5,
            },
            {
              name: 'countryOfBirth',
              label: {
                key: isWU
                  ? 'WesterenUnion.SenderCOB'
                  : 'moneyGram.countryOfBirth',
              },
              type: FIELD_TYPES.SELECT,
              placeholder: t('general.pleaseSelect'),
              modalTitle: t('moneyGram.countryOfBirth'),
              options: Util.Constants.CETIZENSHIP_MONEYGRAM_RESOLVE.map(
                (item: any) => ({
                  label: item.label,
                  value: item.value,
                })
              ),
              disabled: !!shouldCountryOfBirthDisable,
              validation: shouldCountryOfBirthDisable
                ? []
                : [
                    {
                      type: VALIDATION_TYPES.REQUIRED,
                      message: t('beneficiaries.messages.22'),
                    },
                  ],
              order: 6,
            },
            {
              name: 'cityOfBirth',
              label: {
                key: isWU
                  ? 'WesterenUnion.SenderCityOB'
                  : 'moneyGram.cityOfBirth',
              },
              type: FIELD_TYPES.TEXT,
              placeholder: '',
              validation: [
                {
                  type: VALIDATION_TYPES.REQUIRED,
                  message: t('general.pleaseEnter'),
                },
                {
                  type: VALIDATION_TYPES.PATTERN,
                  pattern: '^[a-zA-Z ]{0,50}$',
                  message: t('general.messages.validValue'),
                },
              ],
              order: 7,
            },

            {
              name: 'dateOfBirth',
              label: {
                key: isWU ? 'WesterenUnion.SenderDOB' : 'moneyGram.dateOfBirth',
              },
              type: FIELD_TYPES.DATE,
              placeholder: '', // Empty when disabled - shows actual value
              disabled: true,
              validation: [], // NO validation - gets/sets value like citizenship
              order: 8,
            },
          ],
        },
      ],
    }),
    [t, isWU, occupationList, shouldCountryOfBirthDisable, consumerDetails]
  );

  // Initial values
  const initialValues = useMemo(
    () => ({
      firstName: consumerDetails?.nameEn?.firstName || '',
      fatherName: consumerDetails?.nameEn?.fatherName || '',
      grandFatherName: consumerDetails?.nameEn?.grandFatherName || '',
      lastName: consumerDetails?.nameEn?.familyName || '',
      occupation: occupation || '',
      citizenship: consumerDetails?.nationality || '',
      countryOfBirth: consumerDetails?.nationality || '',
      cityOfBirth: '',
      dateOfBirth: consumerDetails?.dateOfBirth
        ? moment(consumerDetails.dateOfBirth).toDate()
        : undefined,
    }),
    [consumerDetails, occupation]
  );

  // Handle form submission
  const handleSubmit = useCallback(
    async (values: any) => {
      try {
        setLoading(true);

        const dataToSend = {
          senderCitizenship: consumerDetails?.nationality,
          senderCityOfBirth: values.cityOfBirth,
          senderCountryOfBirth:
            values.countryOfBirth || consumerDetails?.nationality,
          senderDateOfBirth: moment(consumerDetails?.dateOfBirth)
            .locale('en')
            .format('YYYY-MM-DD'),
          senderFatherName:
            values.fatherName || consumerDetails?.nameEn?.fatherName,
          senderGrandFatherName:
            values.grandFatherName || consumerDetails?.nameEn?.grandFatherName,
          senderFirstName: consumerDetails?.nameEn?.firstName,
          senderLastName:
            values.lastName || consumerDetails?.nameEn?.familyName,
          senderMobile: userMobile,
          senderOccupation: occupation + '',
        };

        setSenderData(dataToSend);

        // Use navigation methods from ScreenWithMultiSteps
        if (goToScreen) {
          goToScreen(MgResolveScreenNames.RECEIVER_INFO);
        } else if (goToNext) {
          goToNext();
        } else {
          // Fallback to old method
          setActiveStep(MgResolveScreenNames.RECEIVER_INFO);
        }
      } catch (error) {
        console.error('Error submitting sender form:', error);
      } finally {
        setLoading(false);
      }
    },
    [
      setSenderData,
      setActiveStep,
      goToNext,
      goToScreen,
      consumerDetails,
      userMobile,
      occupation,
    ]
  );

  return {
    formConfig,
    initialValues,
    formRef,
    handleSubmit,
    isFormValid,
    setIsFormValid,
    loading,
  };
};

export default useController;
