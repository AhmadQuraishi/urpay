import {useCallback, useMemo, useRef, useState} from 'react';
import {BottomSheetRef} from 'src/v2/components/organisms/bottomSheet';
import {IFormBuilderRef} from 'src/v2/components/organisms/formBuilder';
import {FormConfig} from 'src/v2/components/organisms/formBuilder/types';
import {
  OPERATORS,
  DEPENDENCY_TYPES,
} from 'src/v2/components/organisms/formBuilder/constants';
import {REJECT_REASON_CODES} from '../../utils/requestHelpers';
import {FamilyRequestItem} from '../../api/familyRequests/types';
import {isDelinkOrMobileChange} from '../../utils/requestHelpers';

const RADIO_OPTIONS = [
  {
    label: {key: 'HelpSupport.RejectionReason.Option1'},
    value: REJECT_REASON_CODES.DONT_KNOW_PERSON,
  },
  {
    label: {key: 'HelpSupport.RejectionReason.Option2'},
    value: REJECT_REASON_CODES.WRONG_MOBILE,
  },
  {
    label: {key: 'HelpSupport.RejectionReason.Option3'},
    value: REJECT_REASON_CODES.OTHER,
  },
];

interface UseRejectSheetControllerParams {
  selectedItem: FamilyRequestItem | null;
  onConfirmReject: (reasonCode: string, reason?: string) => Promise<void>;
}

const useRejectSheetController = ({
  selectedItem,
  onConfirmReject,
}: UseRejectSheetControllerParams) => {
  const bottomSheetRef = useRef<BottomSheetRef>(null);
  const formRef = useRef<IFormBuilderRef>(null);

  const [isFormValid, setIsFormValid] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const showOnlyInput = useMemo(
    () => isDelinkOrMobileChange(selectedItem?.type),
    [selectedItem?.type],
  );

  const open = useCallback(() => {
    bottomSheetRef.current?.open();
  }, []);

  const close = useCallback(() => {
    bottomSheetRef.current?.close();
  }, []);

  const handleSubmit = useCallback(
    async (values: {reasonCode?: string; note?: string}) => {
      const code = values.reasonCode || REJECT_REASON_CODES.OTHER;
      const note = values.note || undefined;
      setSubmitting(true);
      try {
        await onConfirmReject(code, note);
        bottomSheetRef.current?.close();
      } finally {
        setSubmitting(false);
      }
    },
    [onConfirmReject],
  );

  const handleCancel = useCallback(() => {
    bottomSheetRef.current?.close();
  }, []);

  const submitForm = useCallback(() => {
    formRef.current?.submitForm();
  }, []);

  const formConfig: FormConfig = useMemo(() => {
    const fields: any[] = [];

    if (!showOnlyInput) {
      fields.push({
        name: 'reasonCode',
        type: 'radio' as const,
        options: RADIO_OPTIONS,
        validation: [
          {
            type: 'required' as const,
            message: {key: 'general.messages.14'},
          },
        ],
      });
    }

    fields.push({
      name: 'note',
      type: 'textarea' as const,
      placeholder: 'Note (Optional)',
      maxLength: 150,
      numberOfLines: 3,
      minHeight: 90,
      ...(showOnlyInput
        ? {
            validation: [
              {
                type: 'required' as const,
                message: {key: 'general.messages.14'},
              },
            ],
          }
        : {
            conditional: {
              show: [
                {
                  field: 'reasonCode',
                  operator: OPERATORS.EQUALS,
                  value: REJECT_REASON_CODES.OTHER,
                  action: DEPENDENCY_TYPES.REQUIRED,
                },
              ],
            },
          }),
    });

    return {
      id: 'rejectForm',
      sections: [{name: 'reject', order: 1, fields}],
    };
  }, [showOnlyInput]);

  const initialValues = useMemo(
    () =>
      showOnlyInput
        ? {reasonCode: REJECT_REASON_CODES.OTHER, note: ''}
        : {reasonCode: '', note: ''},
    [showOnlyInput],
  );

  return {
    bottomSheetRef,
    formRef,
    isFormValid,
    setIsFormValid,
    submitting,
    formConfig,
    initialValues,
    handleSubmit,
    handleCancel,
    submitForm,
    open,
    close,
  };
};

export default useRejectSheetController;
