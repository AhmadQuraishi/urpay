import {useCallback, useContext, useMemo, useRef, useState} from 'react';
import {useTranslation} from 'react-i18next';
import moment from 'moment';
import {Util} from 'urpay/utils';
import {FormConfig} from 'src/v2/components/organisms/formBuilder/types';
import {
  FIELD_TYPES,
  VALIDATION_TYPES,
} from 'src/v2/components/organisms/formBuilder/constants';
import {TfResolveContext} from '../context';

// Validation patterns for full name
const VALIDATE_FULL_NAME = '^[a-zA-Z][a-zA-Z ]{0,48}[a-zA-Z]$';
const VALIDATE_FULL_NAME_INDONESIA = '^[a-zA-Z][a-zA-Z ]{0,48}[a-zA-Z]?$';

const checkIndonesiaCondition = (countryCode: string) => {
  return countryCode === 'IDN';
};

const useController = () => {
  const {t} = useTranslation();
  const context = useContext(TfResolveContext);

  const formRef = useRef<any>(null);
  const [loading, setLoading] = useState(false);
  const [isFormValid, setIsFormValid] = useState(false);

  if (!context) {
    throw new Error('ReceiverInfoStep must be used within TfResolveContext');
  }

  const {transactionDetails, resolveTransaction} = context;

  // Check if Indonesia condition applies
  const isIndonesia = useMemo(() => {
    const countryCode =
      transactionDetails?.beneficiaryDetails?.beneficiary?.countryCode;
    return checkIndonesiaCondition(countryCode);
  }, [transactionDetails]);

  // Form configuration using FormBuilder
  const formConfig: FormConfig = useMemo(
    () => ({
      id: 'transfastResolveForm',
      sections: [
        {
          name: 'receiverInfo',
          title: t('LocalTransfer.BeneficiaryDet.Section'),
          order: 0,
          fields: [
            {
              name: 'fullName',
              label: {key: 'IntTransfer.BenfDet.Label1'},
              type: FIELD_TYPES.TEXT,
              placeholder: t('IntTransfer.BenfDet.Label1'),
              maxLength: 50,
              validation: [
                {
                  type: VALIDATION_TYPES.REQUIRED,
                  message: t('general.pleaseEnter'),
                },
                {
                  type: VALIDATION_TYPES.PATTERN,
                  pattern: isIndonesia
                    ? VALIDATE_FULL_NAME_INDONESIA
                    : VALIDATE_FULL_NAME,
                  message: t('errorCodes.E470030'),
                },
              ],
              order: 0,
            },
            {
              name: 'nationality',
              label: {key: 'IntTransfer.SenderDets.Label13'},
              type: FIELD_TYPES.SELECT,
              placeholder: t('IntTransfer.SenderDets.Label13'),
              modalTitle: t('IntTransfer.SenderDets.Label13'),
              options: Util.Constants.CETIZENSHIP_MONEYGRAM_RESOLVE.map(
                (item: any) => ({
                  label: item.label,
                  value: item.value,
                })
              ),
              validation: [
                {
                  type: VALIDATION_TYPES.REQUIRED,
                  message: t('beneficiaries.messages.22'),
                },
              ],
              order: 1,
            },
            {
              name: 'countryOfBirth',
              label: {key: 'IntTransfer.SenderDets.Label7'},
              type: FIELD_TYPES.SELECT,
              placeholder: t('IntTransfer.SenderDets.Label7'),
              modalTitle: t('IntTransfer.SenderDets.Label7'),
              options: Util.Constants.CETIZENSHIP_MONEYGRAM_RESOLVE.map(
                (item: any) => ({
                  label: item.label,
                  value: item.value,
                })
              ),
              validation: [
                {
                  type: VALIDATION_TYPES.REQUIRED,
                  message: t('beneficiaries.messages.22'),
                },
              ],
              order: 2,
            },
            {
              name: 'cityOfBirth',
              label: {key: 'IntTransfer.SenderDets.Label8'},
              type: FIELD_TYPES.TEXT,
              placeholder: t('IntTransfer.SenderDets.Label8'),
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
              order: 3,
            },
            {
              name: 'dateOfBirth',
              label: {key: 'IntTransfer.SenderDets.Label12'},
              type: FIELD_TYPES.DATE,
              placeholder: t('IntTransfer.SenderDets.Label12'),
              validation: [
                {
                  type: VALIDATION_TYPES.REQUIRED,
                  message: t('beneficiaries.messages.22'),
                },
                {
                  type: VALIDATION_TYPES.MAX_DATE,
                  value: moment().subtract(15, 'years').locale('en').format('YYYY-MM-DD'),
                  message: t('IntTransfer.Under15.ErrorMsg1'),
                },
              ],
              order: 4,
            },
          ],
        },
      ],
    }),
    [t, isIndonesia]
  );

  // Initial values
  const initialValues = useMemo(
    () => ({
      fullName: '',
      nationality: '',
      countryOfBirth: '',
      cityOfBirth: '',
      dateOfBirth: '',
    }),
    []
  );

  // Handle form submission
  const handleSubmit = useCallback(
    async (values: any) => {
      try {
        setLoading(true);

        const receiverData = {
          fullName: values.fullName,
          cityOfBirth: values.cityOfBirth,
          countryOfBirth: values.countryOfBirth,
          dateOfBirth: moment(values.dateOfBirth).locale('en').format('YYYY-MM-DD'),
          nationality: values.nationality,
        };

        await resolveTransaction(receiverData);
      } catch (e: any) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    },
    [resolveTransaction]
  );

  return {
    formConfig,
    initialValues,
    formRef,
    handleSubmit,
    isFormValid,
    setIsFormValid,
    loading,
    transactionDetails,
  };
};

export default useController;




