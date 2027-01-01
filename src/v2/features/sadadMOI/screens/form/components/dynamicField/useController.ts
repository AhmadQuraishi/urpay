import {useCallback, useEffect, useMemo, useRef} from 'react';
import {useFormikContext} from 'formik';

import MOIUtils, {
  DATE_REGEX,
  MOI_FIELD_TYPES,
} from 'src/v2/features/sadadMOI/util';
import type {SadadMOIFieldType} from 'src/v2/features/sadadMOI/api/moi.types';

import languageUtil from 'src/util/languageUtil';

type Props = {
  field: SadadMOIFieldType;
};

export const useDynamicFieldController = (props: Props) => {
  const {values: formValues, setFieldValue} = useFormikContext();

  const isFirstRender = useRef(true);

  const {field} = props;

  const {
    fieldInputType,
    fieldMinLength,
    fieldMaxLength,
    isRequiredField,
    isRefundField,
    fieldNameEn,
    fieldNameAr,
    fieldSequence,
    fieldId,
    fieldCode,
    parentFieldId,
    values,
  } = field || {};

  const parentFieldValue = formValues?.[parentFieldId!]?.valueId;
  const currentFieldValue = formValues?.[fieldId]?.valueId;
  const optionsBasedOnParent = values?.[parentFieldValue] || [];

  const isDateInput = [
    MOI_FIELD_TYPES.DATE,
    MOI_FIELD_TYPES.DATE_HIJRI,
  ].includes(fieldInputType);

  const label = languageUtil.GetVariableTranslation({
    en: fieldNameEn,
    ar: fieldNameAr,
  });

  const inputHintKey = isDateInput ? {key: 'MOI.Birthdate.Hint'} : '';

  const options = useMemo(() => {
    const optionIds = parentFieldId
      ? values?.[parentFieldValue]
      : values?.NO_PARENT;
    return MOIUtils.GetFieldOptions(optionIds || []);
  }, [parentFieldValue]);

  useEffect(() => {
    if (
      parentFieldId &&
      !optionsBasedOnParent.includes(currentFieldValue) &&
      !isFirstRender.current
    ) {
      setFieldValue(fieldId, '');
    }
    isFirstRender.current = false;
  }, [parentFieldId, currentFieldValue]);

  const isFieldDisabled = parentFieldId && !parentFieldValue;
  const modalHeight =
    options?.length < 7 ? options.length * 55 + 200 : undefined;

  const validateDynamicField = useCallback(
    (value: string) => {
      if (!value && isRequiredField) {
        return {key: 'beneficiaries.pleaseEnter'};
      }
      if (
        value &&
        value.length < fieldMinLength &&
        fieldInputType === MOI_FIELD_TYPES.NUMERIC
      ) {
        return {key: 'moiBills.fieldLength'};
      }
      if (value && isDateInput && !DATE_REGEX.test(value)) {
        return {key: 'moiBills.fieldLength'};
      }
      return '';
    },
    [fieldInputType, fieldMinLength, isDateInput, isRequiredField]
  );

  const convertToDateFormat = useCallback(
    (inputString: string) => {
      if (isDateInput) {
        const pattern = /^(\d{0,4})\/?(\d{0,2})\/?(\d{0,2})$/;
        const match = inputString.match(pattern);
        if (match) {
          const year = match[1];
          const month = match[2];
          const day = match[3];
          return `${year}${month ? '/' : ''}${month}${day ? '/' : ''}${day}`;
        }
      } else if (fieldInputType === MOI_FIELD_TYPES.NUMERIC) {
        return inputString.replace(/\D+/g, '');
      } else {
        return inputString;
      }
    },
    [fieldInputType, isDateInput]
  );

  return {
    options,
    label,
    inputHintKey,
    fieldInputType,
    fieldId,
    isFieldDisabled,
    modalHeight,
    maxLength: isDateInput ? 10 : fieldMaxLength,
    convertToDateFormat,
    validateDynamicField,
  };
};
