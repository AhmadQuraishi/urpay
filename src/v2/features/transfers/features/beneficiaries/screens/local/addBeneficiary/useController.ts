import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import API from 'urpay/api';

import * as Yup from 'yup';
import {Util} from 'urpay/utils';
import {useTranslation} from 'react-i18next';
import {IFormBuilderRef} from 'src/v2/components/organisms/formBuilder';
import {
  FIELD_TYPES,
  VALIDATION_TYPES,
} from 'src/v2/components/organisms/formBuilder/constants';
import {useMultiStepFlow} from 'src/v2/components/templates/screens/screenWithMultiSteps';
import {IScreenProps} from 'src/v2/components/templates/screens/screen';
import BeneficiaryContextFlow from '../../../context';
import {BeneficiaryScreens} from '../../../types';
import {
  AddBeneficiaryForm,
  CreateLocalBeneficiaryParams,
  CreateLocalBeneficiaryResult,
} from '../../../util/constant';
import {beneficiaryService} from 'src/v2/features/transfers/business';

function sanitizeIBAN(iban: string): string {
  return (iban || '').replace(/\s+/g, '').toUpperCase();
}

async function resolveBankIdFromIban(iban: string): Promise<string | null> {
  try {
    const response = await API.API_Calls.General.getBanksList();
    if (response?.withError) {
      return null;
    }
    const clean = sanitizeIBAN(iban);
    if (!clean.startsWith('SA') || clean.length < 6) {
      return null;
    }
    const prefix = clean.substring(4, 6);
    const list = response?.body || [];
    const bank = list.find((b: any) => String(b?.IBANprefix) === prefix);
    return bank?.id ? String(bank.id) : null;
  } catch (e) {
    return null;
  }
}

export default function useController() {
  const {t} = useTranslation();
  const multiStepFlow = useMultiStepFlow(BeneficiaryContextFlow);
  const formRef = useRef<IFormBuilderRef>(null);
  const [isValid, setIsValid] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loading, setLoading] = useState(false);
  const [banksList, setBanksList] = useState<
    Array<{label: string; value: string; IBANprefix?: string}>
  >([]);

  const regexConfigs = Util.RemoteConfig.getRegexConfig();

  const fullNameRegex = new RegExp(
    regexConfigs?.localTransfer?.fullName 
  );
  const ibanRegex = new RegExp(regexConfigs?.localTransfer?.IBAN );
  // fetch banks list once
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const response = await API.API_Calls.General.getBanksList();
        if (!mounted) {
          return;
        }
        if (response?.withError) {
          return;
        }
        const list = (response?.body || []).map((x: any) => ({
          label: x?.nameEn || x?.nameAr || '',
          value: String(x?.id ?? ''),
          IBANprefix: x?.IBANprefix,
        }));
        setBanksList(list);
      } catch (e) {}
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const detectBankFromIban = useCallback(
    (iban: string): string => {
      const clean = (iban || '').replace(/\s+/g, '').toUpperCase();
      if (clean.length > 6 && clean.startsWith('SA')) {
        const prefix = clean.substring(4, 6);
        const bank = banksList.find((b) => b.IBANprefix === prefix);
        return bank?.label || '';
      }
      return '';
    },
    [banksList]
  );

  const initialValues: AddBeneficiaryForm = useMemo(
    () => ({
      fullName: '',
      iban: '',
      nickname: '',
      bankName: '',
    }),
    []
  );

  const formConfig = useMemo(
    () => ({
      id: 'add-local-beneficiary',
      sections: [
        {
          name: 'details',
          order: 1,
          fields: [
            {
              name: 'fullName',
              label: {key:"neopLocal.AddLocal.Placeholder1"},
              type: FIELD_TYPES.TEXT,
              required: true,
              validation: [
                {type: VALIDATION_TYPES.REQUIRED, message: { key : 'validation.required'}},
                {
                  type: VALIDATION_TYPES.PATTERN,
                  pattern: '^[a-zA-Z\u0600-\u06FF]{2,}( [a-zA-Z\u0600-\u06FF]{2,}){1,49}$',
                  message: 'Enter a valid full name',
                },
              ],
            },
            {
              name: 'iban',
               label: {key:"neopLocal.AddLocal.Placeholder3"},
              type: Util.Functions.IsIOS() ? FIELD_TYPES.TEXT : FIELD_TYPES.PASSWORD,
              required: true,
              validation: [
                {type: VALIDATION_TYPES.REQUIRED, message: { key : 'validation.required'}},
                {
                  type: VALIDATION_TYPES.PATTERN,
                  pattern: ibanRegex,
                  message: 'Enter a valid IBAN',
                },
              ],
            },
            {
              name: 'bankName',
              label: {key:"neopLocal.AddLocal.Placeholder4"},
              type: FIELD_TYPES.TEXT,
              required: true,
              disabled: true,
              validation: [
                {
                  type: VALIDATION_TYPES.REQUIRED,
                  message: { key : 'validation.required'},
                },
              ],
            },
            {
              name: 'nickname',
             label: {key:"neopLocal.AddLocal.Placeholder2"},
              type: FIELD_TYPES.TEXT,
              required: true,
              validation: [
                {
                  type: VALIDATION_TYPES.REQUIRED,
                  message: { key : 'validation.required'},
                },
              ],
            },
          ],
        },
      ],
    }),
    []
  );

  const computedFields = useMemo(
    () => [
      {
        watchFields: ['iban'],
        compute: (values: any) => {
          const clean = (values?.iban || '').replace(/\s+/g, '').toUpperCase();
          const bank = detectBankFromIban(clean);
          const result: any = {};
          if (values?.iban !== clean) {
            result.iban = clean;
          }
          if (values?.bankName !== bank) {
            result.bankName = bank;
          }
          return result;
        },
      },
    ],
    [detectBankFromIban]
  );

  const validationSchema = useMemo(() => {
    return Yup.object().shape({
      fullName: Yup.string()
        .trim()
        .matches(
          fullNameRegex,
          t('errorCodes.E470031', 'Enter a valid full name')
        )
        .matches(
          /^\S+\s+\S+/,
          t('errorCodes.E470031', 'Enter a valid full name')
        )
        .required(t('validation.required')),
      iban: Yup.string()
        .transform((v) => (v ? v.replace(/\s+/g, '').toUpperCase() : v))
        .required(t('validation.required'))
        .test(
          'is-valid-iban',
          t('errorCodes.E470057', 'Enter a valid IBAN'),
          (val) => !!val && Util.Functions.VerifyLocalIBAN(val)
        ),
      nickname: Yup.string().trim().required(t('validation.required')),
      bankName: Yup.string().trim().required(t('validation.required')),
    });
  }, [t]);

  const validateLocalBeneficiary = useCallback(
    async (
      params: CreateLocalBeneficiaryParams
    ): Promise<CreateLocalBeneficiaryResult> => {
      const {fullName, nickname, iban} = params;
      const cleanIban = sanitizeIBAN(iban);
      setLoading(true);
      try {
        const bankId = await resolveBankIdFromIban(cleanIban);
        if (!bankId) {
          return {ok: false, errorCode: 'E_BANK_ID_NOT_FOUND'};
        }

        const payload = {
          beneficiary: {
            bankId: bankId,
            iban: cleanIban,
            accountHolderName: fullName,
            nickName: nickname,
            relationship: '003',
            isLocal: true,
          },
        };

        const response =
          await beneficiaryService.validateInternationalBeneficiary(
            payload as any
          );

        if (response?.withError) {
          return {ok: false, errorCode: response.errorCode};
        }
        return {ok: true, body: response?.body};
      } finally {
        setLoading(false);
      }
    },
    []
  );
  const createLocalBeneficiary = useCallback(
    async (
      params: CreateLocalBeneficiaryParams
    ): Promise<CreateLocalBeneficiaryResult> => {
      const {fullName, nickname, iban} = params;
      const cleanIban = sanitizeIBAN(iban);
      setLoading(true);
      try {
        const bankId = await resolveBankIdFromIban(cleanIban);
        if (!bankId) {
          return {ok: false, errorCode: 'E_BANK_ID_NOT_FOUND'};
        }

        const payload = {
          beneficiary: {
            bankId: bankId,
            iban: cleanIban,
            accountHolderName: fullName,
            nickName: nickname,
            relationship: '003',
            isLocal: true,
          },
        };

        const response = await beneficiaryService.createBeneficiary(
          payload as any
        );

        if (response?.withError) {
          return {ok: false, errorCode: response.errorCode};
        }
        return {ok: true, body: response?.body};
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const handleSubmit = useCallback(
    (values: AddBeneficiaryForm) => {
      if (multiStepFlow?.states?.setState) {
        multiStepFlow.states.setState((prev) => ({
          ...prev,
          beneficiaryData: {
            fullName: values.fullName,
            iban: values.iban,
            nickname: values.nickname,
            bankName: values.bankName,
          },
        }));
      }
      multiStepFlow?.goToScreen(BeneficiaryScreens.CONFIRM);
    },
    [multiStepFlow]
  );

  const handleCancel = useCallback(() => {
    if (multiStepFlow?.states?.onCancel) {
      multiStepFlow.states.onCancel();
    }
  }, [multiStepFlow]);

  const screenProps = useMemo<IScreenProps>(
    () => ({
      headerProps: {
        headerLabel: {key:"neopLocal.AddLocal.Title"},
        closeIndicator: 'POP',
        onDismiss: handleCancel,
      },
      footerProps: {
        primaryButton: {
          label: {key:"General.Next"},
          onPress: () => formRef.current?.submitForm(),
          disabled: !isValid || isSubmitting,
        },
      },
    }),
    [handleCancel, isSubmitting, isValid]
  );

  const formBuilderProps = useMemo(
    () => ({
      config: formConfig as any,
      initialValues,
      computedFields: computedFields as any,
      onValidityChange: setIsValid,
      onSubmittingChange: setIsSubmitting,
      onSubmit: handleSubmit,
    }),
    [computedFields, formConfig, handleSubmit, initialValues]
  );

  return {
    screenProps,
    formBuilderProps,
    formRef,
    initialValues,
    validationSchema,
    detectBankFromIban,
    banksList,
    validateLocalBeneficiary,
    createLocalBeneficiary,
    loading,
  };
}
