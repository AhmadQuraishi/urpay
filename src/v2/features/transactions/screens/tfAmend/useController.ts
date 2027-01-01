import {useCallback, useMemo, useRef, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';
import {useRoute, useNavigation} from '@react-navigation/native';
import API from 'src/api';
import {SetToast} from 'urpay/redux/redux.actions';
import {getUserWallets} from 'urpay/redux/redux.selectors';
import {FormConfig} from 'src/v2/components/organisms/formBuilder/types';
import {
  FIELD_TYPES,
  VALIDATION_TYPES,
} from 'src/v2/components/organisms/formBuilder/constants';

// Validation patterns for full name
const VALIDATE_FULL_NAME = '^[a-zA-Z][a-zA-Z ]{0,48}[a-zA-Z]$';
const VALIDATE_FULL_NAME_INDONESIA = '^[a-zA-Z][a-zA-Z ]{0,48}[a-zA-Z]?$';

const useController = () => {
  const {t} = useTranslation();
  const route = useRoute() as any;
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const userWallets = useSelector(getUserWallets);

  const formRef = useRef<any>(null);
  const [loading, setLoading] = useState(false);
  const [isFormValid, setIsFormValid] = useState(false);

  const params = route.params || {};
  const isYEMorEGY =
    params.transactionDetails?.country && ['YEM', 'EGY'].indexOf(params.transactionDetails.country) > -1;
  const isIndonesia =
    params.transactionDetails?.country === 'IDN' ||
    route.params?.transactionDetails?.country === 'IDN';

  // Build form fields based on country
  const buildFields = useMemo(() => {
    const fields: any[] = [];

    if (isYEMorEGY) {
      // For YEM and EGY: show firstName, middleName, lastName
      fields.push(
        {
          name: 'firstName',
          label: {key: 'IntTransfer.BeneficiaryDetails.Label1'},
          type: FIELD_TYPES.TEXT,
          placeholder: '',
          maxLength: 30,
          validation: [
            {
              type: VALIDATION_TYPES.REQUIRED,
              message: t('beneficiaries.messages.22'),
            },
            {
              type: VALIDATION_TYPES.PATTERN,
              pattern: isIndonesia
                ? '^$|^[a-zA-Z][a-zA-Z`\\-\\. ]{0,29}$'
                : '^[a-zA-Z][a-zA-Z`\\-\\. ]{0,29}$',
              message: t('general.messages.validValue'),
            },
          ],
          order: 0,
        },
        {
          name: 'secondName',
          label: {key: 'IntTransfer.BeneficiaryDetails.Label2'},
          type: FIELD_TYPES.TEXT,
          placeholder: '',
          maxLength: 30,
          validation: [
            {
              type: VALIDATION_TYPES.REQUIRED,
              message: t('beneficiaries.messages.22'),
            },
            {
              type: VALIDATION_TYPES.PATTERN,
              pattern: isIndonesia
                ? '^$|^[a-zA-Z][a-zA-Z`\\-\\. ]{0,29}$'
                : '^[a-zA-Z][a-zA-Z`\\-\\. ]{0,29}$',
              message: t('general.messages.validValue'),
            },
          ],
          order: 1,
        },
        {
          name: 'lastName',
          label: {key: 'IntTransfer.BeneficiaryDetails.Label3'},
          type: FIELD_TYPES.TEXT,
          placeholder: '',
          maxLength: 30,
          validation: [
            {
              type: VALIDATION_TYPES.REQUIRED,
              message: t('beneficiaries.messages.22'),
            },
            {
              type: VALIDATION_TYPES.PATTERN,
              pattern: isIndonesia
                ? '^$|^[a-zA-Z][a-zA-Z`\\-\\. ]{0,29}$'
                : '^[a-zA-Z][a-zA-Z`\\-\\. ]{0,29}$',
              message: t('general.messages.validValue'),
            },
          ],
          order: 2,
        },
        {
          name: 'secondLastName',
          label: {key: 'IntTransfer.BeneficiaryDetails.Label4'},
          type: FIELD_TYPES.TEXT,
          placeholder: '',
          maxLength: 30,
          validation: [
            {
              type: VALIDATION_TYPES.PATTERN,
              pattern: isIndonesia
                ? '^$|^[a-zA-Z][a-zA-Z`\\-\\. ]{0,29}$'
                : '^[a-zA-Z][a-zA-Z`\\-\\. ]{0,29}$',
              message: t('general.messages.validValue'),
            },
          ],
          order: 3,
        }
      );
    } else {
      // For other countries: show fullName
      fields.push({
        name: 'fullName',
        label: {key: 'beneficiaries.fullName'},
        type: FIELD_TYPES.TEXT,
        placeholder: '',
        maxLength: 50,
        validation: [
          {
            type: VALIDATION_TYPES.REQUIRED,
            message: t('beneficiaries.messages.22'),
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
      });
    }

    return fields;
  }, [t, isYEMorEGY, isIndonesia]);

  // Form configuration
  const formConfig: FormConfig = useMemo(
    () => ({
      id: 'tfAmendForm',
      sections: [
        {
          name: 'beneficiaryInfo',
          order: 0,
          fields: buildFields,
        },
      ],
    }),
    [t, buildFields]
  );

  // Initial values
  const initialValues = useMemo(
    () => ({
      firstName: params.transactionDetails?.firstName || '',
      secondName: params.transactionDetails?.secondName || '',
      lastName: params.transactionDetails?.lastName || '',
      secondLastName: params.transactionDetails?.secondLastName || '',
      fullName: params.transactionDetails?.fullName || '',
    }),
    [params]
  );

  // Handle form submission
  const handleSubmit = useCallback(
    async (values: any) => {
      try {
        setLoading(true);

        let receiverInfo;

        if (!isYEMorEGY) {
          // For non-YEM/EGY countries, parse fullName
          const names = values.fullName.split(/\s+/);
          receiverInfo = {
            FirstName: names[0] || '',
            SecondName: names.length > 2 ? names[1] : '',
            LastName: names.length > 2 ? names[2] : names.length === 2 ? names[1] : '',
            SecondLastName: names.length > 3 ? names[3] : '',
          };
        } else {
          receiverInfo = {
            FirstName: values.firstName || '',
            SecondName: values.secondName || '',
            LastName: values.lastName || '',
            SecondLastName: values.secondLastName || '',
          };
        }

        const response = await API.API_Calls.TransFast.amendTransFastTransaction({
          beneficiaryId: params.transactionDetails?.beneficiaryId,
          sourceWalletNumber: params.sourceWalletNumber,
          transactionReferenceNumber: params.transactionReferenceNumber,
          receiverInfo,
          transactionInfo: {},
        });

        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          return;
        }

        dispatch(
          SetToast(t('IntTransfer.BeneficiaryDetails.SuccessMsg'), 'success')
        );

        if (params.onSuccess) {
          params.onSuccess();
        }

        navigation.goBack();
      } catch (e: any) {
        console.error(e);
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      } finally {
        setLoading(false);
      }
    },
    [params, userWallets, isYEMorEGY, dispatch, t, navigation]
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
