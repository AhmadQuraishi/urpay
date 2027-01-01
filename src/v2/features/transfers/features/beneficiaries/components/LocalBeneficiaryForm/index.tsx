import React, { useMemo, useRef, useState } from 'react';
import FormBuilder from 'src/v2/components/organisms/formBuilder';
import {
  FIELD_TYPES,
  VALIDATION_TYPES,
} from 'src/v2/components/organisms/formBuilder/constants';
import { IFormBuilderRef } from 'src/v2/components/organisms/formBuilder';
import Screen from 'src/v2/components/templates/screens/screen';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import { LabelTranslationType } from 'src/v2/components/atoms/text';

type LocalBeneficiaryFormProps = {
  initialValues: any;
  detectBankFromIban: (iban: string) => string;
  onSubmit: (values: any) => void;
  submitLabel: LabelTranslationType;
  headerLabel: LabelTranslationType;
  loading?: boolean;
  closeIndicator?: 'POP' | 'BOTH';
};

export default function LocalBeneficiaryForm({
  initialValues,
  detectBankFromIban,
  onSubmit,
  submitLabel,
  headerLabel,
  loading = false,
  closeIndicator = 'BOTH',
}: LocalBeneficiaryFormProps) {
  const formRef = useRef<IFormBuilderRef>(null);
  const [isValid, setIsValid] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const formConfig = useMemo(
    () => ({
      id: 'beneficiary-form',
      sections: [
        {
          name: 'details',
          order: 1,
          fields: [
            {
              name: 'fullName',
              label: { key: 'neopLocal.AddLocal.Placeholder1' },
              type: FIELD_TYPES.TEXT,
              required: true,
              validation: [
                { type: VALIDATION_TYPES.REQUIRED, message: { key: 'validation.required' } },
                {
                  type: VALIDATION_TYPES.PATTERN,
                  message: { key: 'validation.invalidFullName' },
                },
              ],
            },
            {
              name: 'iban',
              label: { key: 'neopLocal.AddLocal.Placeholder3' },
              type: FIELD_TYPES.TEXT,
              required: true,
              disabled: true,
              validation: [
                { type: VALIDATION_TYPES.REQUIRED, message: { key: 'validation.required' } },
                {
                  type: VALIDATION_TYPES.PATTERN,
                  pattern: '^[A-Za-z0-9]{6,34}$',
                  message: { key: 'validation.invalidIban' },
                },
              ],
            },
            {
              name: 'bankName',
              label: { key: 'neopLocal.AddLocal.Placeholder4' },
              type: FIELD_TYPES.TEXT,
              required: true,
              disabled: true,
              validation: [
                {
                  type: VALIDATION_TYPES.REQUIRED,
                  message: { key: 'validation.required' },
                },
              ],
            },
            {
              name: 'nickname',
              label: { key: 'neopLocal.AddLocal.Placeholder2' },
              type: FIELD_TYPES.TEXT,
              required: true,
              validation: [
                {
                  type: VALIDATION_TYPES.REQUIRED,
                  message: { key: 'validation.required' },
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
          if (values?.iban !== clean) result.iban = clean;
          if (values?.bankName !== bank) result.bankName = bank;
          return result;
        },
      },
    ],
    [detectBankFromIban]
  );

  return (
    <ScreenWithScroll
      headerProps={{
        headerLabel,
        closeIndicator,
      }}
      footerProps={{
        primaryButton: {
          label: submitLabel,
          onPress: () => formRef.current?.submitForm(),
          disabled: !isValid || isSubmitting || loading,
          loading: loading || isSubmitting,
        },
      }}>
      <FormBuilder
        ref={formRef}
        config={formConfig as any}
        initialValues={initialValues}
        computedFields={computedFields as any}
        onValidityChange={setIsValid}
        onSubmittingChange={setIsSubmitting}
        onSubmit={onSubmit}
      />
    </ScreenWithScroll>
  );
}
